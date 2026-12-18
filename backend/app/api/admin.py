# backend/app/api/admin.py
from fastapi import APIRouter, Depends, File, HTTPException, Query, Request, UploadFile, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from pydantic import BaseModel
from typing import Optional, List, Any
from datetime import datetime, timezone
from pathlib import Path
import shutil
import uuid

from app.core.database import get_db
from app.core.utils import slugify
from app.schemas import (
    UserOut,
    PostCreate, PostUpdate, PostOut,
    GuideCreate, GuideUpdate, GuideOut,
    ServiceCreate, ServiceUpdate, ServiceOut,
)
from app.models import User, Post, Guide, Service, Order, Payment, OrderItem
from app.api.deps import check_admin

router = APIRouter(prefix="/admin", tags=["Admin Dashboard"])
UPLOAD_DIR = Path(__file__).resolve().parents[1] / "uploads"
ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"}
UPDATE_LOG_TAIL_BYTES = 200_000
UPDATE_LOCK_STALE_SECONDS = 2 * 60 * 60
# Danh muc thuoc "Kho tai lieu" (cac danh muc con lai la "Huong dan mien phi")
RESOURCE_CATEGORY_KEYS = ("prompt", "workflow", "skill")

# --- HELPERS ---

def paginate(query, page: int, limit: int):
    total = query.count()
    offset = (page - 1) * limit
    items = query.offset(offset).limit(limit).all()
    total_pages = (total + limit - 1) // limit
    return {
        "success": True,
        "data": items,
        "pagination": {
            "page": page,
            "limit": limit,
            "total": total,
            "total_pages": total_pages,
        },
    }


def ok_response(data: Any, message: str = None):
    resp = {"success": True, "data": data}
    if message:
        resp["message"] = message
    return resp


def process_is_running(pid: int) -> bool:
    import os

    try:
        os.kill(pid, 0)
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True
    except Exception:
        return False


def update_lock_is_active(lock_file: Path) -> bool:
    import time

    if not lock_file.exists():
        return False

    try:
        age_seconds = time.time() - lock_file.stat().st_mtime
    except OSError:
        age_seconds = 0

    if lock_file.is_dir():
        pid_file = lock_file / "pid"
        if pid_file.exists():
            try:
                pid = int(pid_file.read_text(encoding="utf-8").strip())
                if process_is_running(pid):
                    return True
            except Exception:
                if age_seconds <= UPDATE_LOCK_STALE_SECONDS:
                    return True
            shutil.rmtree(lock_file, ignore_errors=True)
            return False

    if age_seconds > UPDATE_LOCK_STALE_SECONDS:
        if lock_file.is_dir():
            shutil.rmtree(lock_file, ignore_errors=True)
        else:
            try:
                lock_file.unlink()
            except OSError:
                pass
        return False

    return True


def read_log_tail(log_file: Path, max_bytes: int = UPDATE_LOG_TAIL_BYTES) -> str:
    try:
        size = log_file.stat().st_size
        with log_file.open("rb") as f:
            if size > max_bytes:
                f.seek(-max_bytes, 2)
                chunk = f.read().decode("utf-8", errors="replace")
                return "[Log da duoc cat ngan, chi hien thi phan cuoi.]\n" + chunk
            return f.read().decode("utf-8", errors="replace")
    except Exception:
        return "Loi khi doc file log."


MEDIA_SUFFIXES = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}
MAX_UPLOAD_BYTES = 15 * 1024 * 1024


def media_public_url(request: Request, filename: str) -> str:
    """Duong dan cong khai cua anh.

    Tren VPS backend chay voi --root-path /api sau Nginx, nen tra ve duong dan
    tuong doi /api/uploads/<file> (dung duoc o ca website lan admin cung domain).
    Khi chay local khong co root_path thi tra ve link day du toi backend.
    """
    root_path = (request.scope.get("root_path") or request.headers.get("x-forwarded-prefix") or "").rstrip("/")
    if root_path:
        return f"{root_path}/uploads/{filename}"
    return f"{str(request.base_url).rstrip('/')}/uploads/{filename}"


@router.get("/media")
def list_media(
    request: Request,
    current_user: User = Depends(check_admin),
):
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    items = []
    for f in UPLOAD_DIR.iterdir():
        if not f.is_file() or f.suffix.lower() not in MEDIA_SUFFIXES:
            continue
        st = f.stat()
        items.append({
            "filename": f.name,
            "url": media_public_url(request, f.name),
            "size": st.st_size,
            "modified_at": datetime.fromtimestamp(st.st_mtime, tz=timezone.utc).isoformat(),
        })
    items.sort(key=lambda x: x["modified_at"], reverse=True)
    return ok_response(items, "OK")


@router.delete("/media/{filename}")
def delete_media(
    filename: str,
    current_user: User = Depends(check_admin),
):
    safe = Path(filename).name
    if safe != filename or Path(safe).suffix.lower() not in MEDIA_SUFFIXES:
        raise HTTPException(status_code=400, detail="Ten file khong hop le.")
    target = UPLOAD_DIR / safe
    if not target.is_file():
        raise HTTPException(status_code=404, detail="Khong tim thay file.")
    target.unlink()
    return ok_response({"filename": safe}, "Da xoa anh.")


@router.post("/media/upload")
def upload_media(
    request: Request,
    file: UploadFile = File(...),
    current_user: User = Depends(check_admin),
):
    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Chi ho tro upload anh jpg, png, webp, gif hoac avif.",
        )

    original_suffix = Path(file.filename or "").suffix.lower()
    suffix = original_suffix if original_suffix in {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"} else ".jpg"
    filename = f"{uuid.uuid4().hex}{suffix}"
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    target = UPLOAD_DIR / filename

    with target.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    if target.stat().st_size > MAX_UPLOAD_BYTES:
        target.unlink(missing_ok=True)
        raise HTTPException(status_code=400, detail="Anh qua lon (toi da 15MB).")

    return ok_response({
        "filename": filename,
        "url": media_public_url(request, filename),
    }, "Upload thanh cong.")


# --- Pydantic schemas for request bodies ---

class UserStatusUpdate(BaseModel):
    user_status: str  # active, inactive, banned

class UserRoleUpdate(BaseModel):
    role: str  # user, admin

class OrderStatusUpdate(BaseModel):
    status: str
    admin_note: Optional[str] = None

class PaymentRefund(BaseModel):
    reason: Optional[str] = None


# --- DASHBOARD ---

@router.get("/dashboard/stats")
def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin)
):
    total_users = db.query(User).count()
    total_posts = db.query(Post).filter(Post.status == "published").count()
    total_guides = db.query(Guide).filter(Guide.status == "published").count()
    total_services = db.query(Service).count()
    total_orders = db.query(Order).count()

    revenue_query = db.query(func.sum(Order.total_amount)).filter(Order.status == "paid").scalar()
    total_revenue = float(revenue_query) if revenue_query else 0.0

    pending_payments_count = db.query(Payment).filter(Payment.status == "pending").count()

    recent_orders_db = (
        db.query(Order)
        .order_by(Order.created_at.desc())
        .limit(5)
        .all()
    )
    recent_orders = []
    for order in recent_orders_db:
        user_email = db.query(User.email).filter(User.id == order.user_id).scalar()
        recent_orders.append({
            "id": order.id,
            "order_code": order.order_code,
            "total_amount": order.total_amount,
            "status": order.status,
            "user_email": user_email or "Unknown",
            "created_at": order.created_at,
        })

    recent_payments_db = (
        db.query(Payment)
        .order_by(Payment.created_at.desc())
        .limit(5)
        .all()
    )
    recent_payments = []
    for p in recent_payments_db:
        user_email = db.query(User.email).filter(User.id == p.user_id).scalar()
        recent_payments.append({
            "id": p.id,
            "order_id": p.order_id,
            "amount": p.amount,
            "payment_method": p.payment_method,
            "status": p.status,
            "user_email": user_email or "Unknown",
            "created_at": p.created_at,
        })

    return {
        "success": True,
        "data": {
            "total_users": total_users,
            "total_posts": total_posts,
            "total_guides": total_guides,
            "total_services": total_services,
            "total_orders": total_orders,
            "total_revenue": total_revenue,
            "pending_payments_count": pending_payments_count,
            "recent_orders": recent_orders,
            "recent_payments": recent_payments,
        },
    }


@router.get("/dashboard/revenue-chart")
def get_revenue_chart(
    days: int = Query(default=30, ge=7, le=365),
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin)
):
    from datetime import datetime, timezone, timedelta

    start_date = datetime.now(timezone.utc) - timedelta(days=days)

    results = (
        db.query(
            func.date(Order.created_at).label("date"),
            func.sum(Order.total_amount).label("revenue"),
            func.count(Order.id).label("order_count"),
        )
        .filter(Order.status == "paid", Order.created_at >= start_date)
        .group_by(func.date(Order.created_at))
        .order_by(func.date(Order.created_at))
        .all()
    )

    data = [
        {
            "date": str(r.date),
            "revenue": float(r.revenue or 0),
            "order_count": r.order_count,
        }
        for r in results
    ]
    return ok_response(data)


# --- USERS ---

@router.get("/users")
def get_users(
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
    search: Optional[str] = None,
    status: Optional[str] = None,
    role: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    query = db.query(User)

    if search:
        search_term = f"%{search}%"
        query = query.filter(
            (User.email.ilike(search_term)) | (User.full_name.ilike(search_term))
        )
    if status:
        query = query.filter(User.status == status)
    if role:
        query = query.filter(User.role == role)

    query = query.order_by(User.created_at.desc())
    return paginate(query, page, limit)


@router.get("/users/{user_id}")
def get_user_detail(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Khong tim thay nguoi dung.")

    orders_count = db.query(Order).filter(Order.user_id == user_id).count()
    payments_count = db.query(Payment).filter(Payment.user_id == user_id).count()

    return ok_response({
        **UserOut.model_validate(user).model_dump(),
        "orders_count": orders_count,
        "payments_count": payments_count,
    })


@router.patch("/users/{user_id}/status", response_model=UserOut)
def update_user_status(
    user_id: int,
    body: UserStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    if body.user_status not in ["active", "inactive", "banned"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Trang thai khong hop le.",
        )

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Khong tim thay nguoi dung.",
        )

    if user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Ban khong the tu khoa tai khoan cua chinh minh.",
        )

    user.status = body.user_status
    db.commit()
    db.refresh(user)
    return user


@router.patch("/users/{user_id}/role", response_model=UserOut)
def update_user_role(
    user_id: int,
    body: UserRoleUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    if body.role not in ["user", "admin"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Vai tro khong hop le.",
        )

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Khong tim thay nguoi dung.",
        )

    if user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Ban khong the tu ha cap quyen admin cua chinh minh.",
        )

    user.role = body.role
    db.commit()
    db.refresh(user)
    return user


# --- BACKWARD COMPAT: old non-paginated endpoints (deprecated, use /admin/users instead) ---

@router.get("/users-all", response_model=List[UserOut], include_in_schema=False)
def get_all_users_deprecated(
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    return db.query(User).order_by(User.created_at.desc()).all()


# ===================== POSTS =====================

@router.get("/posts")
def list_posts(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    search: Optional[str] = None,
    status: Optional[str] = None,
    category: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    query = db.query(Post)
    if search:
        s = f"%{search}%"
        query = query.filter(Post.title.ilike(s) | Post.summary.ilike(s))
    if status:
        query = query.filter(Post.status == status)
    if category:
        query = query.filter(Post.category.ilike(f"%{category}%"))
    query = query.order_by(Post.created_at.desc())
    return paginate(query, page, limit)


@router.get("/posts/{post_id}", response_model=PostOut)
def get_post(post_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Khong tim thay bai viet.")
    return post


@router.post("/posts", response_model=PostOut, status_code=201)
def create_post(post_in: PostCreate, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    slug = slugify(post_in.title)
    dup = db.query(Post).filter(Post.slug == slug).first()
    if dup:
        slug = f"{slug}-{int(datetime.now(timezone.utc).timestamp())}"

    published_at = datetime.now(timezone.utc) if post_in.status == "published" else None
    new_post = Post(
        title=post_in.title, slug=slug, summary=post_in.summary,
        content=post_in.content, thumbnail_url=post_in.thumbnail_url,
        category=post_in.category, status=post_in.status,
        author_id=current_user.id, published_at=published_at,
    )
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return new_post


@router.put("/posts/{post_id}", response_model=PostOut)
def update_post(post_id: int, post_in: PostUpdate, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Khong tim thay bai viet.")

    for field, value in post_in.model_dump(exclude_unset=True).items():
        if field == "status" and value == "published" and post.status != "published":
            post.published_at = datetime.now(timezone.utc)
        setattr(post, field, value)

    if post_in.title is not None:
        new_slug = slugify(post_in.title)
        dup = db.query(Post).filter(Post.slug == new_slug, Post.id != post_id).first()
        if dup:
            new_slug = f"{new_slug}-{int(datetime.now(timezone.utc).timestamp())}"
        post.slug = new_slug

    db.commit()
    db.refresh(post)
    return post


@router.delete("/posts/{post_id}", status_code=204)
def delete_post(post_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Khong tim thay bai viet.")
    db.delete(post)
    db.commit()
    return None


@router.patch("/posts/{post_id}/publish", response_model=PostOut)
def publish_post(post_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Khong tim thay bai viet.")
    post.status = "published"
    post.published_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(post)
    return post


@router.patch("/posts/{post_id}/archive", response_model=PostOut)
def archive_post(post_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Khong tim thay bai viet.")
    post.status = "archived"
    db.commit()
    db.refresh(post)
    return post


# ===================== GUIDES =====================

@router.get("/guides")
def list_guides(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    search: Optional[str] = None,
    status: Optional[str] = None,
    level: Optional[str] = None,
    category: Optional[str] = None,
    kind: Optional[str] = None,  # "guides" (Huong dan mien phi) | "resources" (Kho tai lieu)
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    query = db.query(Guide)
    if search:
        s = f"%{search}%"
        query = query.filter(Guide.title.ilike(s) | Guide.summary.ilike(s))
    if status:
        query = query.filter(Guide.status == status)
    if level:
        query = query.filter(Guide.level == level)
    if category:
        query = query.filter(func.lower(func.trim(Guide.category)) == category.strip().lower())
    if kind in ("guides", "resources"):
        normalized = func.lower(func.replace(func.coalesce(Guide.category, ""), " ", ""))
        is_resource = normalized.in_(RESOURCE_CATEGORY_KEYS)
        query = query.filter(is_resource if kind == "resources" else ~is_resource)
    query = query.order_by(Guide.created_at.desc())
    return paginate(query, page, limit)


@router.get("/guides/{guide_id}", response_model=GuideOut)
def get_guide(guide_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    guide = db.query(Guide).filter(Guide.id == guide_id).first()
    if not guide:
        raise HTTPException(status_code=404, detail="Khong tim thay huong dan.")
    return guide


@router.post("/guides", response_model=GuideOut, status_code=201)
def create_guide(guide_in: GuideCreate, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    slug = slugify(guide_in.title)
    dup = db.query(Guide).filter(Guide.slug == slug).first()
    if dup:
        slug = f"{slug}-{int(datetime.now(timezone.utc).timestamp())}"

    published_at = datetime.now(timezone.utc) if guide_in.status == "published" else None
    new_guide = Guide(
        title=guide_in.title, slug=slug, summary=guide_in.summary,
        content=guide_in.content, thumbnail_url=guide_in.thumbnail_url,
        level=guide_in.level, category=guide_in.category, status=guide_in.status,
        author_id=current_user.id, published_at=published_at,
    )
    db.add(new_guide)
    db.commit()
    db.refresh(new_guide)
    return new_guide


@router.put("/guides/{guide_id}", response_model=GuideOut)
def update_guide(guide_id: int, guide_in: GuideUpdate, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    guide = db.query(Guide).filter(Guide.id == guide_id).first()
    if not guide:
        raise HTTPException(status_code=404, detail="Khong tim thay huong dan.")

    for field, value in guide_in.model_dump(exclude_unset=True).items():
        if field == "status" and value == "published" and guide.status != "published":
            guide.published_at = datetime.now(timezone.utc)
        setattr(guide, field, value)

    if guide_in.title is not None:
        new_slug = slugify(guide_in.title)
        dup = db.query(Guide).filter(Guide.slug == new_slug, Guide.id != guide_id).first()
        if dup:
            new_slug = f"{new_slug}-{int(datetime.now(timezone.utc).timestamp())}"
        guide.slug = new_slug

    db.commit()
    db.refresh(guide)
    return guide


@router.delete("/guides/{guide_id}", status_code=204)
def delete_guide(guide_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    guide = db.query(Guide).filter(Guide.id == guide_id).first()
    if not guide:
        raise HTTPException(status_code=404, detail="Khong tim thay huong dan.")
    db.delete(guide)
    db.commit()
    return None


@router.patch("/guides/{guide_id}/publish", response_model=GuideOut)
def publish_guide(guide_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    guide = db.query(Guide).filter(Guide.id == guide_id).first()
    if not guide:
        raise HTTPException(status_code=404, detail="Khong tim thay huong dan.")
    guide.status = "published"
    guide.published_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(guide)
    return guide


@router.patch("/guides/{guide_id}/archive", response_model=GuideOut)
def archive_guide(guide_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    guide = db.query(Guide).filter(Guide.id == guide_id).first()
    if not guide:
        raise HTTPException(status_code=404, detail="Khong tim thay huong dan.")
    guide.status = "archived"
    db.commit()
    db.refresh(guide)
    return guide


# ===================== SERVICES =====================

@router.get("/services")
def list_services(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    search: Optional[str] = None,
    status: Optional[str] = None,
    service_type: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    query = db.query(Service)
    if search:
        s = f"%{search}%"
        query = query.filter(Service.name.ilike(s) | Service.short_description.ilike(s))
    if status:
        query = query.filter(Service.status == status)
    if service_type:
        query = query.filter(Service.service_type == service_type)
    query = query.order_by(Service.created_at.desc())
    return paginate(query, page, limit)


@router.get("/services/{service_id}", response_model=ServiceOut)
def get_service(service_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Khong tim thay dich vu.")
    return service


@router.post("/services", response_model=ServiceOut, status_code=201)
def create_service(service_in: ServiceCreate, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    slug = slugify(service_in.name)
    dup = db.query(Service).filter(Service.slug == slug).first()
    if dup:
        slug = f"{slug}-{int(datetime.now(timezone.utc).timestamp())}"

    new_service = Service(
        name=service_in.name, slug=slug,
        short_description=service_in.short_description,
        description=service_in.description,
        price=service_in.price, currency=service_in.currency,
        thumbnail_url=service_in.thumbnail_url,
        service_type=service_in.service_type, status=service_in.status,
    )
    db.add(new_service)
    db.commit()
    db.refresh(new_service)
    return new_service


@router.put("/services/{service_id}", response_model=ServiceOut)
def update_service(service_id: int, service_in: ServiceUpdate, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Khong tim thay dich vu.")

    for field, value in service_in.model_dump(exclude_unset=True).items():
        setattr(service, field, value)

    if service_in.name is not None:
        new_slug = slugify(service_in.name)
        dup = db.query(Service).filter(Service.slug == new_slug, Service.id != service_id).first()
        if dup:
            new_slug = f"{new_slug}-{int(datetime.now(timezone.utc).timestamp())}"
        service.slug = new_slug

    db.commit()
    db.refresh(service)
    return service


@router.delete("/services/{service_id}", status_code=204)
def delete_service(service_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Khong tim thay dich vu.")
    db.delete(service)
    db.commit()
    return None


# ===================== ORDERS =====================

@router.get("/orders")
def list_orders(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    search: Optional[str] = None,
    status: Optional[str] = None,
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    query = db.query(Order)
    if search:
        s = f"%{search}%"
        query = query.filter(Order.order_code.ilike(s))
    if status:
        query = query.filter(Order.status == status)
    if date_from:
        query = query.filter(Order.created_at >= datetime.fromisoformat(date_from))
    if date_to:
        query = query.filter(Order.created_at <= datetime.fromisoformat(date_to))

    total = query.count()
    offset = (page - 1) * limit
    orders = query.order_by(Order.created_at.desc()).offset(offset).limit(limit).all()
    total_pages = (total + limit - 1) // limit

    items = []
    for o in orders:
        user_email = db.query(User.email).filter(User.id == o.user_id).scalar()
        items.append({
            "id": o.id, "order_code": o.order_code,
            "total_amount": o.total_amount, "currency": o.currency,
            "status": o.status, "note": o.note,
            "user_email": user_email or "Unknown",
            "created_at": o.created_at, "updated_at": o.updated_at,
        })

    return {
        "success": True,
        "data": items,
        "pagination": {
            "page": page, "limit": limit, "total": total, "total_pages": total_pages,
        },
    }


@router.get("/orders/{order_id}")
def get_order(order_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Khong tim thay don hang.")

    user = db.query(User).filter(User.id == order.user_id).first()
    items = db.query(OrderItem).filter(OrderItem.order_id == order_id).all()

    order_items = []
    for item in items:
        svc = db.query(Service).filter(Service.id == item.service_id).first()
        order_items.append({
            "id": item.id, "service_id": item.service_id,
            "quantity": item.quantity, "unit_price": item.unit_price,
            "total_price": item.total_price,
            "service_name": svc.name if svc else "Unknown",
        })

    payments = db.query(Payment).filter(Payment.order_id == order_id).all()
    payment_list = [
        {
            "id": p.id, "payment_method": p.payment_method,
            "amount": p.amount, "status": p.status,
            "provider_transaction_id": p.provider_transaction_id,
            "paid_at": p.paid_at, "created_at": p.created_at,
        }
        for p in payments
    ]

    return ok_response({
        "id": order.id, "order_code": order.order_code,
        "total_amount": order.total_amount, "currency": order.currency,
        "status": order.status, "note": order.note,
        "created_at": order.created_at, "updated_at": order.updated_at,
        "user": {
            "id": user.id if user else None,
            "email": user.email if user else "Unknown",
            "full_name": user.full_name if user else None,
        } if user else None,
        "items": order_items,
        "payments": payment_list,
    })


@router.put("/orders/{order_id}/status")
def update_order_status(
    order_id: int,
    body: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Khong tim thay don hang.")

    new_status = body.get("status")
    if new_status not in ["pending", "paid", "cancelled", "failed", "refunded"]:
        raise HTTPException(status_code=400, detail="Trang thai khong hop le.")

    order.status = new_status
    if body.get("admin_note"):
        order.note = (order.note or "") + f"\n[Admin {current_user.email}]: {body['admin_note']}"

    db.commit()
    db.refresh(order)
    return ok_response(order)


# ===================== PAYMENTS =====================

@router.get("/payments")
def list_payments(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    status: Optional[str] = None,
    payment_method: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    query = db.query(Payment)
    if status:
        query = query.filter(Payment.status == status)
    if payment_method:
        query = query.filter(Payment.payment_method == payment_method)

    total = query.count()
    offset = (page - 1) * limit
    payments = query.order_by(Payment.created_at.desc()).offset(offset).limit(limit).all()
    total_pages = (total + limit - 1) // limit

    items = []
    for p in payments:
        user_email = db.query(User.email).filter(User.id == p.user_id).scalar()
        order_code = db.query(Order.order_code).filter(Order.id == p.order_id).scalar()
        items.append({
            "id": p.id, "order_id": p.order_id, "order_code": order_code or "Unknown",
            "user_email": user_email or "Unknown",
            "payment_method": p.payment_method, "provider": p.provider,
            "amount": p.amount, "currency": p.currency,
            "status": p.status, "provider_transaction_id": p.provider_transaction_id,
            "paid_at": p.paid_at, "created_at": p.created_at,
        })

    return {
        "success": True,
        "data": items,
        "pagination": {
            "page": page, "limit": limit, "total": total, "total_pages": total_pages,
        },
    }


@router.get("/payments/{payment_id}")
def get_payment(payment_id: int, db: Session = Depends(get_db), current_user: User = Depends(check_admin)):
    p = db.query(Payment).filter(Payment.id == payment_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Khong tim thay giao dich.")
    return ok_response(p)


@router.post("/payments/{payment_id}/confirm")
def confirm_payment(
    payment_id: int,
    body: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    payment = db.query(Payment).filter(Payment.id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Khong tim thay giao dich thanh toan.")
    if payment.status != "pending":
        raise HTTPException(status_code=400, detail="Giao dich da duoc xu ly truoc do.")

    confirm_status = body.get("status", "success")
    tx_id = body.get("provider_transaction_id")

    payment.status = "success" if confirm_status == "success" else "failed"
    payment.paid_at = datetime.now(timezone.utc) if confirm_status == "success" else None
    payment.provider_transaction_id = tx_id

    order = db.query(Order).filter(Order.id == payment.order_id).first()
    if order:
        order.status = "paid" if confirm_status == "success" else "failed"

    db.commit()
    db.refresh(payment)
    return ok_response(payment, "Xac nhan thanh toan thanh cong.")


@router.post("/payments/{payment_id}/refund")
def refund_payment(
    payment_id: int,
    body: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin),
):
    payment = db.query(Payment).filter(Payment.id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Khong tim thay giao dich.")
    if payment.status != "success":
        raise HTTPException(status_code=400, detail="Chi co the refund giao dich da thanh toan.")

    payment.status = "refunded"
    order = db.query(Order).filter(Order.id == payment.order_id).first()
    if order:
        order.status = "refunded"

    db.commit()
    db.refresh(payment)
    return ok_response(payment, "Hoan tien thanh cong.")


# --- SYSTEM UPDATE ENDPOINTS ---

@router.get("/update/check")
def check_system_update(current_user: User = Depends(check_admin)):
    import json
    import os
    import urllib.request
    from pathlib import Path

    project_root = Path(__file__).resolve().parents[3]
    version_file = project_root / "version.json"
    
    if not version_file.exists():
        version_file = Path(__file__).resolve().parents[2] / "version.json"

    if not version_file.exists():
        default_version = {
            "version": "1.0.0",
            "update_url": "https://pub-60c1c60dee41469a9ff4b575ea7e4b43.r2.dev/websiteclone",
            "changelog": "Khởi tạo hệ thống cập nhật tự động"
        }
        try:
            with open(version_file, "w", encoding="utf-8") as f:
                json.dump(default_version, f, indent=2)
        except Exception:
            pass
        local_data = default_version
    else:
        try:
            with open(version_file, "r", encoding="utf-8") as f:
                local_data = json.load(f)
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Lỗi đọc version.json cục bộ: {str(e)}")

    current_v = local_data.get("version", "1.0.0")
    update_url = local_data.get("update_url", "https://pub-60c1c60dee41469a9ff4b575ea7e4b43.r2.dev/websiteclone")

    remote_version_url = f"{update_url.rstrip('/')}/version.json"
    try:
        req = urllib.request.Request(
            remote_version_url,
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
        )
        with urllib.request.urlopen(req, timeout=5) as response:
            remote_data = json.loads(response.read().decode('utf-8'))
    except Exception as e:
        raise HTTPException(
            status_code=400, 
            detail=f"Không thể kết nối đến máy chủ Cloudflare R2 để kiểm tra cập nhật. Lỗi: {str(e)}"
        )

    latest_v = remote_data.get("version", "1.0.0")
    changelog = remote_data.get("changelog", "")

    def parse_v(v_str):
        try:
            return [int(x) for x in v_str.strip().split(".")]
        except Exception:
            return [0, 0, 0]

    has_update = parse_v(latest_v) > parse_v(current_v)

    return {
        "success": True,
        "current_version": current_v,
        "latest_version": latest_v,
        "has_update": has_update,
        "changelog": changelog,
        "update_url": update_url
    }


@router.post("/update/run")
def run_system_update(current_user: User = Depends(check_admin)):
    import io
    import json
    import os
    import subprocess
    import urllib.request
    import zipfile
    from pathlib import Path

    project_root = Path(__file__).resolve().parents[3]
    lock_file = project_root / "update.lock"
    log_file = project_root / "update.log"
    update_script = project_root / "update.sh"

    if not update_script.exists():
        project_root = Path(__file__).resolve().parents[2]
        lock_file = project_root / "update.lock"
        log_file = project_root / "update.log"
        update_script = project_root / "update.sh"

    if not update_script.exists():
        raise HTTPException(status_code=404, detail="Không tìm thấy file kịch bản update.sh trên VPS.")

    if update_lock_is_active(lock_file):
        raise HTTPException(status_code=400, detail="Hệ thống đã đang trong quá trình cập nhật.")

    lock_acquired = False
    try:
        lock_file.mkdir()
        lock_acquired = True
    except FileExistsError:
        raise HTTPException(status_code=400, detail="He thong dang trong qua trinh cap nhat.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Khong the tao khoa cap nhat: {str(e)}")

    try:
        with open(log_file, "w", encoding="utf-8") as f:
            f.write("Khởi động quá trình cập nhật hệ thống...\n")
    except Exception as e:
        if lock_acquired and lock_file.exists():
            shutil.rmtree(lock_file, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Không thể khởi tạo tệp log cập nhật: {str(e)}")

    try:
        version_file = project_root / "version.json"
        if version_file.exists():
            with version_file.open("r", encoding="utf-8") as f:
                local_version_data = json.load(f)
            update_url = local_version_data.get("update_url")
            if update_url:
                remote_zip_url = f"{update_url.rstrip('/')}/update.zip"
                req = urllib.request.Request(
                    remote_zip_url,
                    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
                )
                with urllib.request.urlopen(req, timeout=30) as response:
                    zip_bytes = response.read()
                with zipfile.ZipFile(io.BytesIO(zip_bytes)) as zipf:
                    runtime_script_bytes = zipf.read("update.sh")
                runtime_script_bytes = runtime_script_bytes.replace(b"\r\n", b"\n").replace(b"\r", b"\n")
                runtime_update_script = project_root / ".update_runtime.sh"
                runtime_update_script.write_bytes(runtime_script_bytes)
                update_script = runtime_update_script
                with log_file.open("a", encoding="utf-8", errors="replace") as f:
                    f.write("Da tai update.sh moi nhat tu goi cap nhat tren R2 de chay phien ban updater moi.\n")
    except Exception as e:
        try:
            with log_file.open("a", encoding="utf-8", errors="replace") as f:
                f.write(f"CANH BAO: Khong tai duoc update.sh moi tu R2, su dung update.sh local. Loi: {str(e)}\n")
        except Exception:
            pass

    try:
        # Tự động chuyển CRLF -> LF cho update.sh trước khi chạy (fix lỗi Windows line endings trực tiếp trong Python)
        if update_script.exists():
            with open(update_script, 'rb') as f:
                data = f.read()
            data = data.replace(b'\r\n', b'\n').replace(b'\r', b'\n')
            with open(update_script, 'wb') as f:
                f.write(data)
    except Exception:
        pass  # Nếu không fix được CRLF, vẫn tiếp tục

    try:
        # Thử cấp quyền thực thi (không bắt buộc vì dùng bash trực tiếp)
        os.chmod(str(update_script), 0o755)
    except Exception:
        pass  # Bỏ qua nếu không có quyền chmod - bash vẫn chạy được

    try:
        env = os.environ.copy()
        env["UPDATE_LOCK_HELD"] = "1"
        env.setdefault("NEXT_TELEMETRY_DISABLED", "1")
        log_handle = open(log_file, "a", encoding="utf-8", errors="replace")
        process = subprocess.Popen(
            ["bash", str(update_script)],
            cwd=str(project_root),
            stdout=log_handle,
            stderr=subprocess.STDOUT,
            stdin=subprocess.DEVNULL,
            start_new_session=True,
            env=env,
        )
        log_handle.close()
        try:
            (lock_file / "pid").write_text(str(process.pid), encoding="utf-8")
        except Exception:
            pass
    except FileExistsError:
        raise HTTPException(status_code=400, detail="He thong dang trong qua trinh cap nhat.")
    except Exception as e:
        if lock_acquired and lock_file.exists():
            shutil.rmtree(lock_file, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Không thể kích hoạt tiến trình cập nhật: {str(e)}")

    return {
        "success": True,
        "message": "Đang chạy cập nhật ở chế độ nền. Vui lòng theo dõi log cập nhật."
    }


@router.post("/update/cancel")
def cancel_system_update(current_user: User = Depends(check_admin)):
    import os
    import signal
    import time
    from pathlib import Path

    project_root = Path(__file__).resolve().parents[3]
    lock_file = project_root / "update.lock"
    log_file = project_root / "update.log"

    if not lock_file.exists() and not log_file.exists():
        project_root = Path(__file__).resolve().parents[2]
        lock_file = project_root / "update.lock"
        log_file = project_root / "update.log"

    killed_pid = None
    if lock_file.is_dir():
        pid_file = lock_file / "pid"
        if pid_file.exists():
            try:
                killed_pid = int(pid_file.read_text(encoding="utf-8").strip())
                os.kill(killed_pid, signal.SIGTERM)
                time.sleep(1)
                if process_is_running(killed_pid):
                    os.kill(killed_pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            except Exception:
                pass
        shutil.rmtree(lock_file, ignore_errors=True)
    elif lock_file.exists():
        try:
            lock_file.unlink()
        except OSError:
            pass

    try:
        with log_file.open("a", encoding="utf-8", errors="replace") as f:
            f.write("\n=========================================\n")
            f.write(f"HUY CAP NHAT BI KET - {datetime.now(timezone.utc).isoformat()}\n")
            if killed_pid:
                f.write(f"Da gui tin hieu dung tien trinh update PID {killed_pid}.\n")
            f.write("Da xoa update.lock. Co the bam cap nhat lai tu admin web.\n")
            f.write("=========================================\n")
    except Exception:
        pass

    return {
        "success": True,
        "message": "Da huy tien trinh cap nhat bi ket va xoa khoa update.",
        "killed_pid": killed_pid,
    }


@router.get("/update/status")
def get_system_update_status(current_user: User = Depends(check_admin)):
    import json
    import os
    import urllib.request
    from pathlib import Path

    project_root = Path(__file__).resolve().parents[3]
    lock_file = project_root / "update.lock"
    log_file = project_root / "update.log"
    version_file = project_root / "version.json"

    if not log_file.exists():
        project_root = Path(__file__).resolve().parents[2]
        lock_file = project_root / "update.lock"
        log_file = project_root / "update.log"
        version_file = project_root / "version.json"

    is_updating = update_lock_is_active(lock_file)
    
    logs = ""
    if log_file.exists():
        logs = read_log_tail(log_file)

    current_version = None
    latest_version = None
    version_check_error = None
    try:
        if version_file.exists():
            with version_file.open("r", encoding="utf-8") as f:
                local_data = json.load(f)
            current_version = local_data.get("version")
            update_url = local_data.get("update_url")
            if update_url:
                remote_version_url = f"{update_url.rstrip('/')}/version.json"
                req = urllib.request.Request(
                    remote_version_url,
                    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
                )
                with urllib.request.urlopen(req, timeout=5) as response:
                    remote_data = json.loads(response.read().decode("utf-8"))
                latest_version = remote_data.get("version")
    except Exception as e:
        version_check_error = str(e)

    def parse_version(v_str):
        try:
            return [int(x) for x in str(v_str).strip().split(".")]
        except Exception:
            return [0, 0, 0]

    # Kiểm tra xem update đã kết thúc và kết quả thế nào
    update_success = False
    update_failed = False
    if not is_updating and logs:
        if "CẬP NHẬT HOÀN TẤT THÀNH CÔNG" in logs:
            update_success = True
        elif "CẬP NHẬT THẤT BẠI" in logs:
            update_failed = True
        upper_logs = logs.upper()
        if "CAP NHAT HOAN TAT THANH CONG" in upper_logs:
            update_success = True
        elif "CAP NHAT THAT BAI" in upper_logs or "LOI:" in upper_logs:
            update_failed = True

    if (
        not is_updating
        and not update_failed
        and current_version
        and latest_version
        and parse_version(current_version) >= parse_version(latest_version)
    ):
        update_success = True

    return {
        "success": True,
        "is_updating": is_updating,
        "update_success": update_success,
        "update_failed": update_failed,
        "current_version": current_version,
        "latest_version": latest_version,
        "version_check_error": version_check_error,
        "logs": logs
    }

