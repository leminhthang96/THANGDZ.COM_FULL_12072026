# backend/app/api/bookings.py
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import Optional, List
from app.core.database import get_db
from app.schemas import BookingCreate, BookingOut, BookingStatusUpdate
from app.models import Booking, User
from app.api.deps import check_admin
from app.api.admin import paginate, ok_response

router = APIRouter(prefix="/bookings", tags=["Bookings (Lịch hẹn Meet)"])

@router.post("", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
def create_booking(booking_in: BookingCreate, db: Session = Depends(get_db)):
    db_booking = Booking(
        full_name=booking_in.full_name,
        email=booking_in.email,
        phone=booking_in.phone,
        meeting_type=booking_in.meeting_type,
        topic=booking_in.topic,
        meet_date=booking_in.meet_date,
        meet_time=booking_in.meet_time,
        note=booking_in.note,
        status="pending"
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

@router.get("/admin/all")
def get_all_bookings(
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
    search: Optional[str] = None,
    status: Optional[str] = None,
    meeting_type: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin)
):
    query = db.query(Booking)
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            (Booking.full_name.ilike(search_term)) | 
            (Booking.email.ilike(search_term)) | 
            (Booking.phone.ilike(search_term)) | 
            (Booking.topic.ilike(search_term))
        )
    if status:
        query = query.filter(Booking.status == status)
    if meeting_type:
        query = query.filter(Booking.meeting_type == meeting_type)
        
    query = query.order_by(Booking.created_at.desc())
    return paginate(query, page, limit)

@router.put("/{booking_id}/status")
def update_booking_status(
    booking_id: int,
    status_update: BookingStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin)
):
    db_booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not db_booking:
        raise HTTPException(status_code=404, detail="Không tìm thấy lịch hẹn.")
    db_booking.status = status_update.status
    db.commit()
    db.refresh(db_booking)
    return ok_response(db_booking, "Cập nhật trạng thái thành công.")

@router.delete("/{booking_id}")
def delete_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(check_admin)
):
    db_booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not db_booking:
        raise HTTPException(status_code=404, detail="Không tìm thấy lịch hẹn.")
    db.delete(db_booking)
    db.commit()
    return ok_response(None, "Xóa lịch hẹn thành công.")
