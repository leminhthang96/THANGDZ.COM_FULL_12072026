#!/bin/bash

# Define project directory
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

LOCK_FILE="$PROJECT_DIR/update.lock"
LOG_FILE="$PROJECT_DIR/update.log"
BACKEND_DATABASE_URL="postgresql://postgresql:Thang123456@127.0.0.1:5432/thangdz_web"

run_light() {
    local cpu_count=1
    local cpu_limit="${BUILD_CPU_CORES:-2}"
    if command -v nproc >/dev/null 2>&1; then
        cpu_count=$(nproc)
    fi
    if [ "$cpu_count" -gt 1 ] && command -v taskset >/dev/null 2>&1; then
        if [ "$cpu_limit" -gt "$cpu_count" ]; then
            cpu_limit="$cpu_count"
        fi
        local last_core=$((cpu_limit - 1))
        if command -v ionice >/dev/null 2>&1; then
            taskset -c "0-$last_core" ionice -c2 -n7 nice -n 10 "$@"
        else
            taskset -c "0-$last_core" nice -n 10 "$@"
        fi
    elif command -v ionice >/dev/null 2>&1; then
        ionice -c2 -n7 nice -n 10 "$@"
    else
        nice -n 10 "$@"
    fi
}

install_node_deps() {
    run_light npm install --legacy-peer-deps --prefer-offline --no-audit 2>&1 || echo "CANH BAO: npm install failed, continuing..."
}

build_next() {
    NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS="--max-old-space-size=1536" run_light npm run build 2>&1
}

# Atomic lock: prevents multiple admin clicks/API calls from starting several builds at once.
if [ "${UPDATE_LOCK_HELD:-}" = "1" ] && [ -d "$LOCK_FILE" ]; then
    echo "$$" > "$LOCK_FILE/pid" 2>/dev/null || true
elif mkdir "$LOCK_FILE" 2>/dev/null; then
    echo "$$" > "$LOCK_FILE/pid" 2>/dev/null || true
else
    echo "Qua trinh cap nhat da dang chay..."
    exit 1
fi

# Cleanup function - always remove lock, write final status
cleanup() {
    local exit_code=$?
    rm -rf "$LOCK_FILE"
    if [ $exit_code -ne 0 ]; then
        echo "" >> "$LOG_FILE"
        echo "=========================================" >> "$LOG_FILE"
        echo "LỖI: CẬP NHẬT THẤT BẠI! (exit code: $exit_code) - $(date)" >> "$LOG_FILE"
        echo "=========================================" >> "$LOG_FILE"
    fi
}
trap cleanup EXIT

echo "========================================="
echo "BẮT ĐẦU CẬP NHẬT HỆ THỐNG - $(date)"
echo "Thư mục dự án: $PROJECT_DIR"
echo "========================================="

# Tự động sửa quyền sở hữu toàn bộ thư mục về user hiện tại để tránh lỗi Permission Denied
CURRENT_USER=$(whoami)
echo "Đang cấu hình quyền sở hữu thư mục cho user: $CURRENT_USER..."
sudo chown -R $CURRENT_USER:$CURRENT_USER "$PROJECT_DIR" 2>/dev/null || echo "CẢNH BÁO: Không thể chown thư mục dự án, tiếp tục..."

# 1. Đọc version.json cục bộ
if [ ! -f "version.json" ]; then
    echo "Lỗi: Không tìm thấy file version.json cục bộ!"
    exit 1
fi

UPDATE_URL=$(python3 -c "import json; print(json.load(open('version.json'))['update_url'])")
CURRENT_VERSION=$(python3 -c "import json; print(json.load(open('version.json'))['version'])")

echo "Phiên bản hiện tại: $CURRENT_VERSION"
echo "Đường dẫn tải cập nhật: $UPDATE_URL"

# 2. Tải version.json từ Cloudflare R2 để kiểm tra phiên bản mới nhất
echo "Đang kiểm tra phiên bản mới trên R2..."
wget -q -O /tmp/remote_version.json "$UPDATE_URL/version.json" || curl -s -o /tmp/remote_version.json "$UPDATE_URL/version.json"

LATEST_VERSION=$(python3 -c "import json; print(json.load(open('/tmp/remote_version.json'))['version'])")
CHANGELOG=$(python3 -c "import json; print(json.load(open('/tmp/remote_version.json'))['changelog'])")

echo "Phiên bản mới nhất trên server: $LATEST_VERSION"
echo "Nội dung cập nhật (Changelog): $CHANGELOG"

# 3. Tải file update.zip
ZIP_URL="$UPDATE_URL/update.zip"
echo "Đang tải file cập nhật từ $ZIP_URL..."
wget -q -O /tmp/update.zip "$ZIP_URL" || curl -s -L -o /tmp/update.zip "$ZIP_URL"

if [ ! -s /tmp/update.zip ]; then
    echo "Lỗi: File update.zip rỗng hoặc tải thất bại!"
    exit 1
fi

echo "Tải file update.zip thành công ($(du -h /tmp/update.zip | cut -f1))"

# 4. Giải nén file cập nhật
echo "Đang giải nén file cập nhật..."
EXTRACT_DIR="/tmp/update_extract_$(date +%s)"
rm -rf "$EXTRACT_DIR"
mkdir -p "$EXTRACT_DIR"
python3 -m zipfile -e /tmp/update.zip "$EXTRACT_DIR"

# 5. Sao chép đè mã nguồn mới vào thư mục dự án (loại trừ update.sh để tránh lỗi tự ghi đè khi đang chạy)
echo "Đang cập nhật mã nguồn mới..."
for item in "$EXTRACT_DIR"/*; do
    if [ "$(basename "$item")" != "update.sh" ]; then
        cp -rf "$item" "$PROJECT_DIR/"
    fi
done
echo "Sao chép mã nguồn hoàn tất."

# 5a. Xóa các file mã nguồn frontend đã bị xóa trong phiên bản mới.
# cp -rf chỉ chép đè, không xóa file cũ; file cũ còn sót lại có thể import thứ đã bị gỡ
# và làm hỏng next build (lỗi 502). Chỉ dọn trong thư mục src của 2 frontend,
# KHÔNG đụng tới backend (backend/app/uploads chứa ảnh người dùng tải lên).
echo "Dọn các file frontend không còn trong phiên bản mới..."
python3 - "$EXTRACT_DIR" "$PROJECT_DIR" << 'PYEOF' || echo "CANH BAO: Khong don duoc file cu, tiep tuc..."
import os, sys
extract_dir, project_dir = sys.argv[1], sys.argv[2]
for rel_dir in ("website_thangdz/frontend/src", "web_quantri_thangdz/src"):
    new_root = os.path.join(extract_dir, rel_dir)
    old_root = os.path.join(project_dir, rel_dir)
    if not os.path.isdir(new_root) or not os.path.isdir(old_root):
        continue
    for root, dirs, files in os.walk(old_root, topdown=False):
        rel = os.path.relpath(root, old_root)
        for name in files:
            if not os.path.exists(os.path.join(new_root, rel, name)):
                os.remove(os.path.join(root, name))
                print("Da xoa file cu:", os.path.join(rel_dir, rel, name))
        if root != old_root and not os.listdir(root):
            os.rmdir(root)
PYEOF

# 5b. Tạo file .env.local cho Frontend nếu chưa có
FRONTEND_ENV="$PROJECT_DIR/website_thangdz/frontend/.env.local"
if [ ! -f "$FRONTEND_ENV" ]; then
    echo "Tạo file .env.local cho Frontend..."
    cat > "$FRONTEND_ENV" << 'ENVEOF'
NEXT_PUBLIC_API_URL=https://thangdz.com/api
N8N_CHAT_WEBHOOK_URL=https://thangdepzai.devttt.com/webhook/thangdz
ENVEOF
    echo "Đã tạo .env.local cho Frontend."
else
    echo "File .env.local đã tồn tại, bỏ qua."
fi

# 6. Cập nhật Backend
echo "Cập nhật dependencies cho Backend..."
ADMIN_ENV="$PROJECT_DIR/web_quantri_thangdz/.env.local"
if [ ! -f "$ADMIN_ENV" ] || ! grep -q "^NEXT_PUBLIC_API_URL=https://thangdz.com/api$" "$ADMIN_ENV"; then
    echo "Cap nhat .env.local cho Admin..."
    cat > "$ADMIN_ENV" << 'ENVEOF'
NEXT_PUBLIC_API_URL=https://thangdz.com/api
ENVEOF
fi

BACKEND_ENV="$PROJECT_DIR/backend/.env"
if [ ! -f "$BACKEND_ENV" ] || grep -q "postgres:postgres@localhost\|ENV=development" "$BACKEND_ENV"; then
    echo "Cap nhat .env production cho Backend..."
    cat > "$BACKEND_ENV" << ENVEOF
DATABASE_URL=$BACKEND_DATABASE_URL
SECRET_KEY=b9000a6e744d2d48bf5b27376c9a997092928502db1bc6c1ec0c1285bf8a48b8
ACCESS_TOKEN_EXPIRE_MINUTES=60
REFRESH_TOKEN_EXPIRE_DAYS=7
ENV=production
CORS_ORIGINS=https://thangdz.com,https://www.thangdz.com
ENVEOF
fi

cd "$PROJECT_DIR/backend"
if [ -d "venv" ] && [ -f "venv/bin/pip" ]; then
    run_light ./venv/bin/pip install -r requirements.txt 2>&1 || echo "CẢNH BÁO: pip install có lỗi nhưng tiếp tục..."
else
    echo "CẢNH BÁO: Không tìm thấy venv, bỏ qua cập nhật pip."
fi

# 7. Cập nhật Frontend Website
echo "Cập nhật và Build Frontend Website..."
cd "$PROJECT_DIR/website_thangdz/frontend"
install_node_deps
build_next
echo "Build Frontend Website hoàn tất."

# 8. Cập nhật Frontend Admin
echo "Cập nhật và Build Frontend Admin..."
cd "$PROJECT_DIR/web_quantri_thangdz"
install_node_deps
build_next
echo "Build Frontend Admin hoàn tất."

# 9. Finalize before restarting services.
# The admin page polls update.log through the backend. If backend/admin are
# restarted before this success marker is written, the browser can stay stuck.
echo "Hoan tat build va copy ma nguon. Ghi trang thai thanh cong truoc khi restart dich vu..."

cp -f "$EXTRACT_DIR/update.sh" "$PROJECT_DIR/update.sh" 2>/dev/null || true
rm -rf "$EXTRACT_DIR"
rm -f "$PROJECT_DIR/.update_runtime.sh" 2>/dev/null || true

echo ""
echo "========================================="
echo "CAP NHAT HOAN TAT THANH CONG - $(date)"
echo "He thong da cap nhat len phien ban moi $LATEST_VERSION."
echo "Dang len lich restart dich vu o nen de trang quan tri khong bi ket..."
echo "========================================="

rm -rf "$LOCK_FILE"

RESTART_HELPER="/tmp/thangdz_restart_${LATEST_VERSION}_$(date +%s).sh"
cat > "$RESTART_HELPER" << RESTART_EOF
#!/bin/bash
sleep 8
cd "$PROJECT_DIR"
{
  echo ""
  echo "========================================="
  echo "BAT DAU RESTART DICH VU SAU CAP NHAT - \$(date)"
  echo "========================================="
  pm2 restart thangdz-frontend --update-env || echo "CANH BAO: Khong the restart thangdz-frontend"
  sleep 2
  pm2 restart thangdz-admin --update-env || echo "CANH BAO: Khong the restart thangdz-admin"
  sleep 2
  pm2 restart thangdz-backend --update-env || pm2 start "$PROJECT_DIR/backend/venv/bin/uvicorn" --name "thangdz-backend" --interpreter none --cwd "$PROJECT_DIR/backend" --max-memory-restart 512M --restart-delay 5000 --max-restarts 10 -- app.main:app --host 127.0.0.1 --port 8000 --root-path /api
  pm2 save || true
  echo "RESTART DICH VU HOAN TAT - \$(date)"
  rm -f "$RESTART_HELPER"
} >> "$LOG_FILE" 2>&1
RESTART_EOF
chmod +x "$RESTART_HELPER"
nohup bash "$RESTART_HELPER" >/dev/null 2>&1 &

exit 0

# 9. Khởi động lại các dịch vụ
echo "Khởi động lại các dịch vụ..."

CURRENT_USER=$(whoami)
echo "User đang chạy tiến trình cập nhật: $CURRENT_USER"

# Restart backend - thử systemctl trước, nếu thất bại hoặc không có quyền thì tự động fallback sang PM2 trực tiếp
echo "Restart frontend va admin qua PM2..."
pm2 restart thangdz-frontend --update-env 2>&1 || echo "CANH BAO: Khong the restart thangdz-frontend"
pm2 restart thangdz-admin --update-env 2>&1 || echo "CANH BAO: Khong the restart thangdz-admin"

echo "Kiem tra backend hien tai truoc khi len lich restart..."
curl -fsS http://127.0.0.1:8000/health >/dev/null 2>&1 && echo "Backend health check: OK" || echo "CANH BAO: Backend health check that bai"

RESTARTED_BACKEND=true
if false && systemctl list-units --full --all 2>/dev/null | grep -q thangdz-backend; then
    echo "Restart backend qua systemctl..."
    if systemctl restart thangdz-backend 2>&1; then
        echo "Restart backend qua systemctl thành công."
        RESTARTED_BACKEND=true
    else
        echo "CẢNH BÁO: systemctl restart thất bại, thử chuyển sang PM2..."
    fi
fi

if [ "$RESTARTED_BACKEND" = false ]; then
    echo "Không dùng systemd hoặc systemctl thất bại, tiến hành restart backend qua PM2 trực tiếp..."
    pm2 restart thangdz-backend 2>&1 || echo "CẢNH BÁO: Không thể restart thangdz-backend trực tiếp qua PM2."
fi
if false && ! pm2 describe thangdz-backend >/dev/null 2>&1; then
    pm2 start "$PROJECT_DIR/backend/venv/bin/uvicorn" --name "thangdz-backend" --interpreter none --cwd "$PROJECT_DIR/backend" --max-memory-restart 512M --restart-delay 5000 --max-restarts 10 -- app.main:app --host 127.0.0.1 --port 8000 --root-path /api
fi
sleep 3

curl -fsS http://127.0.0.1:8000/health >/dev/null 2>&1 && echo "Backend health check: OK" || echo "CẢNH BÁO: Backend health check thất bại"

# Restart frontend và admin qua PM2 trực tiếp (không dùng sudo vì current user là www đã sở hữu PM2 rồi)
echo "Restart frontend và admin qua PM2..."
pm2 restart thangdz-frontend 2>&1 || echo "CẢNH BÁO: Không thể restart thangdz-frontend"
pm2 restart thangdz-admin 2>&1 || echo "CẢNH BÁO: Không thể restart thangdz-admin"


# Cập nhật chính file update.sh ở bước cuối cùng
cp -f "$EXTRACT_DIR/update.sh" "$PROJECT_DIR/update.sh" 2>/dev/null || true
rm -rf "$EXTRACT_DIR"

echo "Len lich restart backend sau khi update hoan tat de admin web khong bi ket..."
nohup bash -c "sleep 15; pm2 restart thangdz-backend --update-env || pm2 start '$PROJECT_DIR/backend/venv/bin/uvicorn' --name thangdz-backend --interpreter none --cwd '$PROJECT_DIR/backend' --max-memory-restart 512M --restart-delay 5000 --max-restarts 10 -- app.main:app --host 127.0.0.1 --port 8000 --root-path /api; pm2 save" >> "$LOG_FILE" 2>&1 &

echo ""
echo "========================================="
echo "CẬP NHẬT HOÀN TẤT THÀNH CÔNG! - $(date)"
echo "Hệ thống sẽ hoạt động với phiên bản mới $LATEST_VERSION."
echo "========================================="
