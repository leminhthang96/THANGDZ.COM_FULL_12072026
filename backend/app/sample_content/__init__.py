# -*- coding: utf-8 -*-
"""Nạp bài viết mẫu (Hướng dẫn miễn phí, Kho tài liệu, Tin tức) vào database.

- Chạy tự động mỗi lần backend khởi động (qua seed_db), nhưng CHỈ MỘT LẦN:
  sau khi nạp xong sẽ tạo file đánh dấu backend/.sample_content_v1.done.
  Nhờ vậy nếu bạn xoá bớt bài mẫu trong admin, lần khởi động sau chúng không quay lại.
- Bài nào đã có cùng slug thì bỏ qua, không ghi đè bài bạn đã sửa.
- Muốn nạp lại: xoá file đánh dấu rồi khởi động lại backend.
"""
from datetime import datetime, timedelta, timezone
from pathlib import Path

from .guides_n8n_vibe_claude import GUIDES as GUIDES_A
from .guides_agents import GUIDES as GUIDES_B
from .resources import RESOURCES
from .news import POSTS

MARKER = Path(__file__).resolve().parents[2] / ".sample_content_v1.done"

# Ảnh bìa nằm trong website_thangdz/frontend/public/covers (website phục vụ trực tiếp).
COVERS = {
    "n8n": "/covers/n8n.webp",
    "Vibe coding": "/covers/vibe-coding.webp",
    "Claude": "/covers/claude.webp",
    "OpenClaw": "/covers/openclaw.webp",
    "Hermes Agent": "/covers/hermes-agent.webp",
    "Muse": "/covers/muse.webp",
    "Prompt": "/covers/prompt.webp",
    "Workflow": "/covers/workflow.webp",
    "Skill": "/covers/skill.webp",
    "Tin AI": "/covers/tin-tuc.webp",
    "Cập nhật": "/covers/tin-tuc.webp",
}


def seed_sample_content(db, author_id: int) -> None:
    from app.models import Guide, Post

    if MARKER.exists():
        print("Sample content already seeded (marker found).")
        return

    now = datetime.now(timezone.utc).replace(tzinfo=None)
    guides = GUIDES_A + GUIDES_B + RESOURCES
    added_g = added_p = 0

    # Bài đầu danh sách là bài "cũ" nhất, để thứ tự hiển thị tự nhiên.
    total = len(guides)
    for i, g in enumerate(guides):
        if db.query(Guide).filter(Guide.slug == g["slug"]).first():
            continue
        published = now - timedelta(hours=(total - i) * 7)
        db.add(Guide(
            title=g["title"],
            slug=g["slug"],
            summary=g["summary"],
            content=g["content"].strip() + "\n",
            category=g["category"],
            level=g.get("level", "beginner"),
            thumbnail_url=COVERS.get(g["category"]),
            status="published",
            author_id=author_id,
            published_at=published,
            created_at=published,
            updated_at=published,
        ))
        added_g += 1

    for i, p in enumerate(POSTS):
        if db.query(Post).filter(Post.slug == p["slug"]).first():
            continue
        published = now - timedelta(days=(len(POSTS) - i) * 2)
        db.add(Post(
            title=p["title"],
            slug=p["slug"],
            summary=p["summary"],
            content=p["content"].strip() + "\n",
            category=p["category"],
            thumbnail_url=COVERS.get(p["category"]),
            status="published",
            author_id=author_id,
            published_at=published,
            created_at=published,
            updated_at=published,
        ))
        added_p += 1

    db.commit()
    try:
        MARKER.write_text(f"seeded {added_g} guides, {added_p} posts at {now.isoformat()}\n", encoding="utf-8")
    except OSError as e:  # không ghi được marker thì lần sau vẫn bỏ qua nhờ kiểm tra slug
        print(f"Could not write sample content marker: {e}")
    print(f"Sample content seeded: {added_g} guides/resources, {added_p} posts.")
