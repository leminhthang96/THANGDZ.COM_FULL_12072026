// frontend/src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Code, Cpu, ShieldCheck, Star, Calendar, Clock, Video, MapPin, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { api, Service, Post, Guide } from '@/lib/api';

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    meeting_type: 'online',
    topic: 'Tư vấn ứng dụng AI & Tối ưu quy trình Doanh nghiệp',
    meet_date: '',
    meet_time: 'Sáng (8h00 - 11h30)',
    note: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleBookingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBookingForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);
    try {
      await api.createBooking(bookingForm);
      setSubmitSuccess(true);
      setBookingForm({
        full_name: '',
        email: '',
        phone: '',
        meeting_type: 'online',
        topic: 'Tư vấn ứng dụng AI & Tối ưu quy trình Doanh nghiệp',
        meet_date: '',
        meet_time: 'Sáng (8h00 - 11h30)',
        note: ''
      });
    } catch (err: any) {
      setSubmitError(err.message || 'Không thể gửi yêu cầu đặt lịch. Vui lòng thử lại sau.');
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const [servicesData, postsData, guidesData] = await Promise.all([
          api.getServices(),
          api.getPosts(),
          api.getGuides()
        ]);
        setServices(servicesData.slice(0, 3));
        setPosts(postsData.slice(0, 2));
        setGuides(guidesData.slice(0, 2));
      } catch (err) {
        console.error('Loi tai du lieu:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 flex flex-col gap-24">
      {/* 1. Hero Section */}
      <section className="min-h-[70vh] flex flex-col lg:flex-row items-center justify-between gap-12 py-12 relative">
        <div className="flex-1 flex flex-col items-start text-left gap-6 lg:max-w-[60%]">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs text-cyan-300 font-semibold tracking-wider uppercase">
            <Cpu className="w-4 h-4 animate-spin-slow" />
            <span>AI & Digital Transformation Consultant</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Tối ưu quy trình & bứt phá với <br />
            <span className="text-gradient">Giải Pháp AI & Chuyển Đổi Số</span>
          </h1>
          
          <p className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed">
            Chào mừng bạn đến với Lê Minh Thắng (ThangDz) - Chuyên gia tư vấn và triển khai giải pháp Trí Tuệ Nhân Tạo (AI), Chatbot thông minh, và tự động hóa quy trình Chuyển đổi số toàn diện cho Doanh nghiệp, Tổ chức và Cá nhân.
          </p>
          
          <div className="flex gap-4 items-center">
            <button 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('dat-lich-meet')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="glow-btn flex items-center gap-2"
            >
              <span>Đặt lịch tư vấn ngay</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <Link href="/gioi-thieu" className="secondary-btn">
              <span>Hồ sơ chuyên gia</span>
            </Link>
          </div>
        </div>

        <div className="flex-grow-0 flex-shrink-0 flex justify-center items-center w-full lg:w-auto">
          <img 
            src="/chandung.png" 
            alt="Lê Minh Thắng (ThangDz) - AI Expert" 
            className="w-[300px] md:w-[450px] lg:w-[500px] h-auto object-contain rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      </section>

      {/* 2. Dịch vụ nổi bật */}
      <section className="flex flex-col gap-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Dịch vụ & Giải pháp</h2>
            <p className="text-slate-400 text-sm mt-2">Các gói giải pháp và khóa học công nghệ chất lượng cao được thiết kế chi tiết.</p>
          </div>
          <Link href="/giai-phap" className="text-cyan-400 text-sm font-semibold flex items-center gap-1 hover:underline">
            <span>Xem tất cả dịch vụ</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-panel h-80 animate-pulse bg-slate-900/30"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.id} className="glass-panel p-6 flex flex-col justify-between min-h-[360px]">
                <div className="flex flex-col gap-4">
                  <div className="p-3 bg-cyan-500/10 text-cyan-300 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Code className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white hover:text-cyan-300 transition-colors">
                    <Link href={`/giai-phap/${service.slug}`}>{service.name}</Link>
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                    {service.short_description}
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xl font-extrabold text-white">
                    {formatPrice(service.price)}
                  </span>
                  <Link href={`/giai-phap/${service.slug}`} className="glow-btn py-2.5 px-5 text-xs">
                    <span>Xem chi tiết</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. Bài viết & Hướng dẫn mới nhất */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Tin tức */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Tin tức công nghệ</h2>
            <Link href="/tin-tuc" className="text-cyan-400 text-sm font-semibold hover:underline">Xem tất cả</Link>
          </div>
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <div key={post.id} className="glass-panel p-6 flex flex-col gap-4">
                <span className="text-xs text-purple-400 font-semibold uppercase tracking-wider">{post.category}</span>
                <h3 className="text-lg font-bold text-white hover:text-cyan-300 transition-colors">
                  <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                  {post.summary}
                </p>
                <div className="flex justify-between items-center text-xs text-slate-500 mt-2">
                  <span>Lê Minh Thắng</span>
                  <span>{new Date(post.created_at).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hướng dẫn */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Hướng dẫn lập trình</h2>
            <Link href="/huong-dan" className="text-cyan-400 text-sm font-semibold hover:underline">Xem tất cả</Link>
          </div>
          <div className="flex flex-col gap-4">
            {guides.map((guide) => (
              <div key={guide.id} className="glass-panel overflow-hidden flex flex-col gap-4">
                {guide.thumbnail_url && (
                  <Link href={`/huong-dan/${guide.slug}`} className="block aspect-[16/9] overflow-hidden bg-slate-950/60">
                    <img
                      src={guide.thumbnail_url}
                      alt={guide.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none';
                      }}
                    />
                  </Link>
                )}
                <div className="flex flex-col gap-4 p-6">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-purple-400 font-semibold uppercase tracking-wider">{guide.category}</span>
                  <span className="text-xs bg-cyan-500/10 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/20">{guide.level}</span>
                </div>
                <h3 className="text-lg font-bold text-white hover:text-cyan-300 transition-colors">
                  <Link href={`/huong-dan/${guide.slug}`}>{guide.title}</Link>
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                  {guide.summary}
                </p>
                <div className="flex justify-between items-center text-xs text-slate-500 mt-2">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Bài học thực hành</span>
                  </span>
                  <span>{new Date(guide.created_at).toLocaleDateString('vi-VN')}</span>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quy trình Section */}
      <section id="quy-trinh" className="flex flex-col gap-12 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Quy Trình Triển Khai</h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Quy trình làm việc 4 bước tinh gọn và tối ưu giúp cá nhân, doanh nghiệp nhanh chóng tích hợp AI & Tự động hóa vào vận hành.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Khảo sát & Tư vấn',
              desc: 'Phân tích quy trình hiện tại, tìm ra các điểm nghẽn và xác định những khâu có thể ứng dụng AI để tối ưu chi phí & thời gian.',
              color: 'from-cyan-500 to-blue-500'
            },
            {
              step: '02',
              title: 'Thiết kế giải pháp',
              desc: 'Xây dựng kiến trúc chatbot AI, luồng tự động hóa công việc (n8n/Make) và lựa chọn mô hình AI (GPT-4o, Claude) phù hợp nhất.',
              color: 'from-blue-500 to-indigo-500'
            },
            {
              step: '03',
              title: 'Triển khai & Tích hợp',
              desc: 'Tiến hành lập trình, thiết lập hệ thống, kết nối API và đưa trợ lý AI hoạt động trực tiếp trên các kênh Zalo, Telegram, Website.',
              color: 'from-indigo-500 to-purple-500'
            },
            {
              step: '04',
              title: 'Bàn giao & Đào tạo',
              desc: 'Hướng dẫn sử dụng chi tiết, đào tạo nhân sự làm chủ công nghệ và hỗ trợ kỹ thuật bảo trì liên tục 24/7 để vận hành ổn định.',
              color: 'from-purple-500 to-pink-500'
            }
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-6 relative overflow-hidden group hover:border-cyan-500/30 transition-all duration-300">
              <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${item.color}`} />
              <div className="text-3xl font-black bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-300 mb-2">
                {item.step}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="flex flex-col gap-12 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Câu Hỏi Thường Gặp (FAQ)</h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Giải đáp một số thắc mắc phổ biến về dịch vụ tư vấn triển khai AI & Chuyển đổi số.
          </p>
        </div>

        <div className="max-w-3xl mx-auto w-full flex flex-col gap-4">
          {[
            {
              q: 'Chi phí triển khai Chatbot AI & Tự động hóa là bao nhiêu?',
              a: 'Chi phí phụ thuộc hoàn toàn vào quy mô và yêu cầu cụ thể của từng dự án (từ các gói chatbot cá nhân cơ bản đến hệ thống tự động hóa doanh nghiệp đa kênh). Vui lòng đặt lịch hẹn tư vấn 1-on-1 để tôi khảo sát thực tế và đưa ra báo giá tối ưu nhất cho bạn.'
            },
            {
              q: 'Doanh nghiệp của tôi chưa biết bắt đầu từ đâu, tôi có thể đặt lịch hẹn không?',
              a: 'Hoàn toàn được! Phần lớn khách hàng của tôi bắt đầu từ con số 0 về AI. Trong buổi hẹn Meet, tôi sẽ gợi ý cho bạn những quy trình đơn giản nhất có thể tự động hóa ngay để thấy hiệu quả tức thì.'
            },
            {
              q: 'Thời gian hoàn thành một dự án AI thông thường là bao lâu?',
              a: 'Đối với các dự án Chatbot AI/tự động hóa vừa và nhỏ, thời gian triển khai từ 1 đến 2 tuần. Với các dự án tích hợp hệ thống nội bộ lớn của doanh nghiệp, thời gian có thể kéo dài từ 3 đến 6 tuần.'
            },
            {
              q: 'Hình thức họp Offline được tổ chức ở đâu?',
              a: 'Đối với các lịch hẹn trực tiếp (Offline), chúng ta có thể gặp tại văn phòng làm việc của bạn hoặc một quán cafe thuận tiện tại khu vực Hà Nội. Thông tin chi tiết sẽ được tôi liên hệ xác nhận cụ thể sau khi bạn gửi yêu cầu đặt lịch.'
            }
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-6 flex flex-col gap-2 border border-white/5 hover:border-white/10 transition-colors">
              <h3 className="text-base md:text-lg font-bold text-cyan-300 flex items-start gap-2.5">
                <span className="text-white opacity-40">Q.</span>
                <span>{item.q}</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed pl-6 border-l border-white/5 mt-1">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3.5. Section Đặt Lịch Hẹn Meet */}
      <section id="dat-lich-meet" className="flex flex-col gap-12 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Đặt Lịch Tư Vấn 1-On-1</h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Bạn cần giải đáp thắc mắc, tư vấn chiến lược AI hoặc định hướng Chuyển đổi số cho doanh nghiệp/cá nhân? Hãy đặt lịch hẹn online (qua Google Meet) hoặc gặp trực tiếp offline cùng tôi.
          </p>
        </div>

        <div className="glass-panel p-8 md:p-12 relative overflow-hidden max-w-4xl mx-auto w-full">
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"></div>

          {submitSuccess ? (
            <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-2">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-white">Gửi Yêu Cầu Thành Công!</h3>
              <p className="text-slate-300 max-w-md text-sm leading-relaxed">
                Cảm ơn bạn. Tôi đã nhận được yêu cầu đặt lịch hẹn của bạn và sẽ phản hồi, xác nhận qua Email/Zalo sớm nhất trong vòng 24 giờ tới.
              </p>
              <button 
                onClick={() => setSubmitSuccess(false)}
                className="mt-6 text-xs text-cyan-400 hover:text-cyan-300 font-semibold border-b border-cyan-400/30 pb-0.5 hover:border-cyan-300"
              >
                Đặt thêm một lịch hẹn khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="flex flex-col gap-6 relative z-10">
              {submitError && (
                <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl flex items-start gap-3 text-sm">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Họ tên */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="full_name" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Họ và tên của bạn</label>
                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    required
                    value={bookingForm.full_name}
                    onChange={handleBookingChange}
                    placeholder="Ví dụ: Nguyễn Văn A"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Địa chỉ Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={bookingForm.email}
                    onChange={handleBookingChange}
                    placeholder="example@gmail.com"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                  />
                </div>

                {/* Số điện thoại */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Số điện thoại / Zalo</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={bookingForm.phone}
                    onChange={handleBookingChange}
                    placeholder="Ví dụ: 0987654321"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                  />
                </div>

                {/* Hình thức */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="meeting_type" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Hình thức gặp mặt</label>
                  <select
                    id="meeting_type"
                    name="meeting_type"
                    value={bookingForm.meeting_type}
                    onChange={handleBookingChange}
                    className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors cursor-pointer"
                  >
                    <option value="online">Online (Qua Google Meet/Zoom)</option>
                    <option value="offline">Offline (Gặp mặt trực tiếp)</option>
                  </select>
                </div>

                {/* Chủ đề tư vấn */}
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label htmlFor="topic" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Chủ đề cần tư vấn</label>
                  <select
                    id="topic"
                    name="topic"
                    value={bookingForm.topic}
                    onChange={handleBookingChange}
                    className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors cursor-pointer"
                  >
                    <option value="Tư vấn ứng dụng AI & Tối ưu quy trình Doanh nghiệp">Tư vấn ứng dụng AI & Tối ưu quy trình Doanh nghiệp (Enterprise AI)</option>
                    <option value="Thiết kế & Tích hợp Chatbot AI chăm sóc khách hàng">Thiết kế & Tích hợp Chatbot AI chăm sóc khách hàng (AI Chatbots)</option>
                    <option value="Chuyển đổi số & Tự động hóa phòng ban/quy trình">Chuyển đổi số & Tự động hóa phòng ban/quy trình (Automation)</option>
                    <option value="Đào tạo kỹ năng ứng dụng AI cho Cá nhân/Tổ chức">Đào tạo kỹ năng ứng dụng AI cho Cá nhân/Tổ chức (AI Training)</option>
                    <option value="Yêu cầu tư vấn khác">Yêu cầu tư vấn khác (Khác)</option>
                  </select>
                </div>

                {/* Ngày hẹn mong muốn */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="meet_date" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Ngày hẹn mong muốn</label>
                  <input
                    type="date"
                    id="meet_date"
                    name="meet_date"
                    required
                    value={bookingForm.meet_date}
                    onChange={handleBookingChange}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors cursor-pointer"
                  />
                </div>

                {/* Khung giờ mong muốn */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="meet_time" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Khung giờ mong muốn</label>
                  <select
                    id="meet_time"
                    name="meet_time"
                    value={bookingForm.meet_time}
                    onChange={handleBookingChange}
                    className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors cursor-pointer"
                  >
                    <option value="Sáng (8h00 - 11h30)">Sáng (8h00 - 11h30)</option>
                    <option value="Chiều (13h30 - 17h00)">Chiều (13h30 - 17h00)</option>
                    <option value="Tối (19h00 - 21h30)">Tối (19h00 - 21h30)</option>
                  </select>
                </div>
              </div>

              {/* Ghi chú */}
              <div className="flex flex-col gap-2">
                <label htmlFor="note" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Mô tả chi tiết nhu cầu của bạn</label>
                <textarea
                  id="note"
                  name="note"
                  rows={4}
                  value={bookingForm.note}
                  onChange={handleBookingChange}
                  placeholder="Ghi rõ chi tiết về dự án của bạn hoặc nội dung bạn cần trao đổi để tôi chuẩn bị tài liệu tốt nhất..."
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-y min-h-[100px]"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center mt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="glow-btn px-8 py-3.5 text-sm font-semibold flex items-center justify-center gap-2 w-full md:w-auto cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Đang gửi yêu cầu...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Xác Nhận Đặt Lịch Hẹn</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 4. Ý kiến khách hàng */}
      <section className="glass-panel p-10 flex flex-col items-center text-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"></div>
        
        <div className="flex gap-1 text-amber-400">
          {[1,2,3,4,5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
        </div>
        <blockquote className="text-lg md:text-xl font-medium text-slate-200 max-w-3xl italic leading-relaxed">
          &ldquo;Khóa học Next.js của anh Thắng được xây dựng cực kỳ thực chiến, chỉ bảo tận tình từ khâu viết code backend đến cấu hình deploy server Ubuntu. Mình đã tự tin xây dựng và vận hành dự án thực tế ngay sau khi học.&rdquo;
        </blockquote>
        <div>
          <cite className="not-italic font-bold text-white text-base">Hoàng Văn Nam</cite>
          <p className="text-xs text-slate-500 mt-0.5">Học viên khóa học Next.js & Full-stack</p>
        </div>
      </section>
    </div>
  );
}
