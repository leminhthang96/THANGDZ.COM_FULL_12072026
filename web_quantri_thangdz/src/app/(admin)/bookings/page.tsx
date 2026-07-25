'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Booking, PaginatedResponse } from '@/types/index';
import { api } from '@/lib/api';
import { formatDateShort } from '@/lib/utils';
import { useToast } from '@/contexts/ToastContext';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import Pagination from '@/components/shared/Pagination';
import EmptyState from '@/components/shared/EmptyState';
import {
  Search,
  Filter,
  Check,
  X,
  Trash2,
  Calendar,
  Clock,
  Video,
  MapPin,
  Mail,
  Phone,
  User,
  Info,
} from 'lucide-react';

const STATUS_COLORS: Record<string, string> = {
  pending: 'badge-warning',
  confirmed: 'badge-success',
  cancelled: 'badge-error',
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'Đang chờ',
  confirmed: 'Đã xác nhận',
  cancelled: 'Đã hủy',
};

const MEETING_TYPE_LABELS: Record<string, string> = {
  online: 'Google Meet / Zoom',
  offline: 'Gặp mặt trực tiếp',
};

export default function BookingsPage() {
  const { showToast } = useToast();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const limit = 15;

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { page, limit };
      if (search) params.search = search;
      if (statusFilter !== 'all') params.status = statusFilter;
      if (typeFilter !== 'all') params.meeting_type = typeFilter;

      const res: PaginatedResponse<Booking> = await api.getBookings(params);
      setBookings(res.data);
      setTotal(res.pagination.total);
      setTotalPages(res.pagination.total_pages);
    } catch (err: any) {
      showToast(err.message || 'Không thể tải danh sách lịch hẹn', 'error');
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, typeFilter, showToast]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchBookings();
  };

  const handleUpdateStatus = async (id: number, status: 'confirmed' | 'cancelled' | 'pending') => {
    try {
      const res = await api.updateBookingStatus(id, status);
      showToast(res.message || 'Cập nhật trạng thái lịch hẹn thành công!', 'success');
      
      // Update local state
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status } : b))
      );
      if (selectedBooking && selectedBooking.id === id) {
        setSelectedBooking((prev) => prev ? { ...prev, status } : null);
      }
    } catch (err: any) {
      showToast(err.message || 'Cập nhật trạng thái thất bại.', 'error');
    }
  };

  const handleDeleteBooking = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa lịch hẹn này không?')) return;
    try {
      const res = await api.deleteBooking(id);
      showToast(res.message || 'Xóa lịch hẹn thành công!', 'success');
      setBookings((prev) => prev.filter((b) => b.id !== id));
      if (selectedBooking && selectedBooking.id === id) {
        setSelectedBooking(null);
      }
      setTotal((prev) => prev - 1);
    } catch (err: any) {
      showToast(err.message || 'Không thể xóa lịch hẹn.', 'error');
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="page-title">Quản lý lịch hẹn Meet</h1>
          <p className="page-subtitle">Xem và duyệt các yêu cầu tư vấn AI & Chuyển đổi số từ khách hàng.</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="glass-card p-4 mb-6">
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Tìm theo tên, email, SĐT..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input pl-10"
            />
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-muted" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="form-select text-xs py-1.5"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="pending">Đang chờ</option>
                <option value="confirmed">Đã xác nhận</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </div>

            {/* Type Filter */}
            <div className="flex items-center gap-2">
              <Video size={14} className="text-muted" />
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setPage(1);
                }}
                className="form-select text-xs py-1.5"
              >
                <option value="all">Tất cả hình thức</option>
                <option value="online">Online</option>
                <option value="offline">Offline</option>
              </select>
            </div>

            <button type="submit" className="btn btn-secondary py-1.5 px-4 text-xs font-semibold">
              Áp dụng
            </button>
          </div>
        </form>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Bookings List Table */}
        <div className="lg:col-span-2 glass-card overflow-hidden">
          {loading ? (
            <div className="p-12 flex justify-center"><LoadingSpinner /></div>
          ) : bookings.length === 0 ? (
            <EmptyState
              title="Không tìm thấy lịch hẹn nào"
              description="Chưa có yêu cầu đặt lịch hẹn nào được ghi nhận."
              icon={<Calendar size={48} />}
            />
          ) : (
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Khách hàng</th>
                    <th>Hình thức</th>
                    <th>Thời gian</th>
                    <th>Trạng thái</th>
                    <th className="text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr
                      key={booking.id}
                      onClick={() => setSelectedBooking(booking)}
                      className={`cursor-pointer hover:bg-white/5 transition-colors ${
                        selectedBooking?.id === booking.id ? 'bg-white/5 border-l-2 border-cyan-400' : ''
                      }`}
                    >
                      <td>
                        <div>
                          <div className="font-semibold text-white">{booking.full_name}</div>
                          <div className="text-xs text-muted mt-0.5">{booking.phone}</div>
                        </div>
                      </td>
                      <td>
                        <span className="flex items-center gap-1.5 text-xs text-slate-300">
                          {booking.meeting_type === 'online' ? (
                            <>
                              <Video size={14} className="text-cyan-400" />
                              <span>Online</span>
                            </>
                          ) : (
                            <>
                              <MapPin size={14} className="text-purple-400" />
                              <span>Offline</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td>
                        <div>
                          <div className="text-sm font-medium text-white">{booking.meet_date}</div>
                          <div className="text-xs text-muted mt-0.5">{booking.meet_time}</div>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${STATUS_COLORS[booking.status]}`}>
                          {STATUS_LABELS[booking.status]}
                        </span>
                      </td>
                      <td className="text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-1.5">
                          {booking.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(booking.id, 'confirmed')}
                                title="Xác nhận lịch hẹn"
                                className="p-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded hover:bg-emerald-500/20 transition-colors"
                              >
                                <Check size={14} />
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                                title="Hủy lịch hẹn"
                                className="p-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded hover:bg-rose-500/20 transition-colors"
                              >
                                <X size={14} />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => handleDeleteBooking(booking.id)}
                            title="Xóa lịch hẹn"
                            className="p-1.5 bg-white/5 text-rose-400 hover:bg-rose-500/10 rounded transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="p-4 border-t border-white/5">
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    total={total}
                    limit={limit}
                    onPageChange={(p) => setPage(p)}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Selected Booking Details Side-Panel */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-white border-b border-white/5 pb-3 flex items-center gap-2 mb-4">
            <Info size={18} className="text-cyan-400" />
            <span>Chi tiết lịch hẹn</span>
          </h2>

          {selectedBooking ? (
            <div className="flex flex-col gap-5">
              {/* User Info */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-cyan-300">
                    <User size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{selectedBooking.full_name}</h3>
                    <span className="text-xs text-muted">Đặt hẹn ngày: {formatDateShort(selectedBooking.created_at)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Mail size={14} className="text-muted" />
                  <a href={`mailto:${selectedBooking.email}`} className="hover:text-cyan-400">{selectedBooking.email}</a>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Phone size={14} className="text-muted" />
                  <a href={`tel:${selectedBooking.phone}`} className="hover:text-cyan-400">{selectedBooking.phone}</a>
                </div>
              </div>

              <hr className="border-white/5" />

              {/* Meet details */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Thông tin cuộc họp</span>
                
                <div className="flex items-center gap-2 text-sm text-white font-medium">
                  <Calendar size={14} className="text-cyan-400" />
                  <span>Ngày: {selectedBooking.meet_date}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-white font-medium">
                  <Clock size={14} className="text-cyan-400" />
                  <span>Khung giờ: {selectedBooking.meet_time}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-white font-medium">
                  {selectedBooking.meeting_type === 'online' ? (
                    <>
                      <Video size={14} className="text-cyan-400" />
                      <span>Hình thức: {MEETING_TYPE_LABELS.online}</span>
                    </>
                  ) : (
                    <>
                      <MapPin size={14} className="text-purple-400" />
                      <span>Hình thức: {MEETING_TYPE_LABELS.offline}</span>
                    </>
                  )}
                </div>
              </div>

              <hr className="border-white/5" />

              {/* Topic & Note */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Chủ đề tư vấn</span>
                  <div className="text-sm font-semibold text-white">{selectedBooking.topic}</div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Nội dung chi tiết</span>
                  <div className="text-sm text-slate-300 bg-white/5 p-3 rounded-lg border border-white/5 leading-relaxed min-h-[60px] whitespace-pre-wrap">
                    {selectedBooking.note || 'Không có ghi chú thêm.'}
                  </div>
                </div>
              </div>

              <hr className="border-white/5" />

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Thay đổi trạng thái</span>
                
                <div className="flex items-center justify-between gap-3 mt-1">
                  <span className={`badge ${STATUS_COLORS[selectedBooking.status]} py-1.5 px-3`}>
                    {STATUS_LABELS[selectedBooking.status]}
                  </span>

                  <div className="flex gap-2">
                    {selectedBooking.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleUpdateStatus(selectedBooking.id, 'confirmed')}
                          className="btn btn-primary py-1.5 px-3 text-xs flex items-center gap-1 font-semibold"
                        >
                          <Check size={14} />
                          <span>Xác nhận</span>
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(selectedBooking.id, 'cancelled')}
                          className="btn bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 border border-rose-500/30 py-1.5 px-3 text-xs flex items-center gap-1 font-semibold"
                        >
                          <X size={14} />
                          <span>Hủy lịch</span>
                        </button>
                      </>
                    )}
                    {selectedBooking.status !== 'pending' && (
                      <button
                        onClick={() => handleUpdateStatus(selectedBooking.id, 'pending')}
                        className="btn btn-secondary py-1.5 px-3 text-xs flex items-center gap-1 font-semibold"
                      >
                        <span>Đặt lại chờ duyệt</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-muted text-sm flex flex-col items-center gap-2">
              <Calendar size={32} className="opacity-20" />
              <span>Bấm chọn một lịch hẹn trong danh sách để xem thông tin chi tiết.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
