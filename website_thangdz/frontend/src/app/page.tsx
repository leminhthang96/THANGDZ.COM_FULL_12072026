// frontend/src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Code, Star, Calendar, CheckCircle2, AlertCircle, RefreshCw, MessageCircle, Globe, Building2, GraduationCap, Sparkles, Heart, Zap, Users, Award, HeadphonesIcon, Settings } from 'lucide-react';
import { api, Service, Post, Guide } from '@/lib/api';
import FeaturedProjects from '@/components/FeaturedProjects';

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

  return (
    <div className="flex flex-col gap-0">
      {/* ============================================ */}
      {/* 1. HERO SECTION */}
      {/* ============================================ */}
      <section className="hero-surface relative overflow-hidden border-b border-slate-200/60">
        <div className="absolute inset-0 pointer-events-none opacity-60 [background-image:linear-gradient(to_right,rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] [background-size:44px_44px] sm:[background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        <div className="blob w-72 h-72 sm:w-[28rem] sm:h-[28rem] bg-blue-300/50 -top-24 -right-24" />
        <div className="blob w-64 h-64 sm:w-96 sm:h-96 bg-cyan-200/50 bottom-0 -left-24" />

        <div className="container-x relative z-10 grid items-center gap-10 md:gap-8 lg:gap-12 py-10 sm:py-14 md:grid-cols-[1.35fr_1fr] lg:grid-cols-[1.5fr_1fr] lg:min-h-[calc(100svh-4.5rem)] lg:py-16">
          <div className="flex flex-col items-center text-center md:items-start md:text-left gap-5 sm:gap-6 animate-fade-in-up">
            <div className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>AI &amp; Automation Consultant</span>
            </div>

            <h1 className="font-extrabold leading-[1.08] tracking-tight text-[2.1rem] sm:text-5xl md:text-[2.75rem] lg:text-[3.4rem] xl:text-[4rem]">
              <span className="block">Xin chào, tôi là</span>
              <span className="block text-gradient pb-1">Lê Minh Thắng</span>
              <span className="mt-1 block text-slate-400 text-xl sm:text-2xl md:text-[1.6rem] lg:text-3xl font-bold">(ThangDz)</span>
            </h1>

            <p className="text-slate-500 text-[0.95rem] sm:text-base lg:text-lg max-w-xl leading-relaxed">
              Tôi giúp <strong className="text-slate-800">doanh nghiệp, tổ chức và cá nhân</strong>{' '}ứng dụng AI vào công việc thực tế — từ Chatbot AI thông minh, Web App &amp; công cụ trực tuyến, đến tự động hóa quy trình và chuyển đổi số toàn diện.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('dat-lich-meet')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="glow-btn w-full sm:w-auto !py-3.5 !px-7"
              >
                <Calendar className="w-4 h-4" />
                <span>Đặt lịch tư vấn miễn phí</span>
              </button>
              <Link href="/gioi-thieu" className="secondary-btn w-full sm:w-auto !py-3.5 !px-7">
                <span>Tìm hiểu về tôi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mini Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-2 w-full max-w-xl">
              {[
                { value: '50+', label: 'Dự án hoàn thành' },
                { value: '3+', label: 'Năm kinh nghiệm' },
                { value: '100%', label: 'Khách hàng hài lòng' },
              ].map((stat, idx) => (
                <div key={idx} className="rounded-2xl border border-white bg-white/80 backdrop-blur px-2 py-3 sm:px-4 sm:py-4 text-center md:text-left shadow-[0_8px_24px_rgba(37,99,235,0.08)]">
                  <span className="block text-xl sm:text-2xl lg:text-3xl font-extrabold text-gradient leading-none">{stat.value}</span>
                  <span className="block text-[11px] sm:text-xs text-slate-500 font-medium mt-1.5 leading-snug">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end animate-fade-in-up-delay-1">
            <div className="relative w-[240px] sm:w-[300px] md:w-full md:max-w-[320px] lg:max-w-[380px] xl:max-w-[420px]">
              <div className="absolute -inset-3 sm:-inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-cyan-300/20 to-indigo-500/20 blur-xl" />
              <div className="absolute -inset-1.5 rounded-[1.75rem] bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-600 opacity-90" />
              <img
                src="/chandung.png"
                alt="Lê Minh Thắng (ThangDz) - AI Expert"
                className="relative w-full h-auto object-contain rounded-[1.5rem] bg-white"
              />

              {/* Floating badges */}
              <div className="absolute -left-4 sm:-left-8 top-8 sm:top-10 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 shadow-xl shadow-blue-900/10 border border-slate-100 animate-float">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-bold text-slate-800 leading-tight">Chatbot AI</p>
                  <p className="text-[10px] text-slate-400 leading-tight">Trả lời 24/7</p>
                </div>
              </div>
              <div className="absolute -right-3 sm:-right-6 bottom-10 sm:bottom-14 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 shadow-xl shadow-blue-900/10 border border-slate-100 animate-float [animation-delay:1.5s]">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Zap className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-bold text-slate-800 leading-tight">Tự động hóa</p>
                  <p className="text-[10px] text-slate-400 leading-tight">n8n · Make · API</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 2. DỰ ÁN TIÊU BIỂU */}
      {/* ============================================ */}
      <FeaturedProjects className="bg-blue-50/45" />

      {/* ============================================ */}
      {/* 3. TÔI CÓ THỂ GIÚP GÌ CHO BẠN? */}
      {/* ============================================ */}
      <section className="section bg-white">
        <div className="container-x flex flex-col gap-10 md:gap-14">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-4 animate-fade-in-up">
            <h2 className="section-title">
              Tôi có thể <span className="text-gradient">giúp gì</span> cho bạn?
            </h2>
            <p className="section-lead">
              Dù bạn là cá nhân muốn nâng cao hiệu suất công việc, startup cần tăng tốc phát triển, hay doanh nghiệp lớn muốn chuyển đổi số — tôi đều có giải pháp phù hợp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {[
              {
                icon: <MessageCircle className="w-7 h-7" />,
                title: 'Chatbot AI Thông Minh',
                desc: 'Xây dựng trợ lý AI tự động cho Zalo, Telegram, Facebook, Website — trả lời khách hàng 24/7, chốt đơn, chăm sóc sau bán hàng, giảm tải nhân sự và tăng tỷ lệ chuyển đổi.',
                highlights: ['Tích hợp đa kênh', 'Hiểu ngữ cảnh tiếng Việt', 'Tự học từ dữ liệu'],
                color: 'from-blue-500 to-sky-400',
                lightBg: 'bg-blue-50',
                lightText: 'text-blue-600'
              },
              {
                icon: <Globe className="w-7 h-7" />,
                title: 'Web App & Công Cụ Trực Tuyến',
                desc: 'Thiết kế & phát triển website, web app, landing page, dashboard quản lý, công cụ nội bộ — giao diện đẹp, hiệu năng cao, tối ưu SEO và trải nghiệm người dùng.',
                highlights: ['Next.js / React', 'Dashboard quản lý', 'Responsive mọi thiết bị'],
                color: 'from-indigo-500 to-blue-400',
                lightBg: 'bg-indigo-50',
                lightText: 'text-indigo-600'
              },
              {
                icon: <Building2 className="w-7 h-7" />,
                title: 'Giải Pháp AI cho Doanh Nghiệp',
                desc: 'Tư vấn chiến lược AI, tối ưu quy trình vận hành, tự động hóa workflow (n8n/Make), tích hợp GPT-4o/Claude vào hệ thống nội bộ — giảm chi phí, tăng năng suất.',
                highlights: ['Tự động hóa workflow', 'Tối ưu quy trình', 'Giảm chi phí vận hành'],
                color: 'from-blue-600 to-indigo-500',
                lightBg: 'bg-blue-50',
                lightText: 'text-blue-700'
              },
              {
                icon: <GraduationCap className="w-7 h-7" />,
                title: 'Đào Tạo & Mentoring AI',
                desc: 'Khóa học 1-on-1 về Prompt Engineering, xây dựng Chatbot, lập trình web với AI, ứng dụng AI vào công việc hàng ngày — phù hợp cả người mới bắt đầu và chuyên gia.',
                highlights: ['Học 1-on-1', 'Thực hành ngay', 'Hỗ trợ sau khóa học'],
                color: 'from-sky-500 to-blue-400',
                lightBg: 'bg-sky-50',
                lightText: 'text-sky-600'
              },
            ].map((item, idx) => (
              <div key={idx} className="glass-panel card-lift p-6 sm:p-8 flex flex-col gap-4 sm:gap-5 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-50/60 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`w-14 h-14 rounded-2xl ${item.lightBg} ${item.lightText} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {item.highlights.map((h, hIdx) => (
                    <span key={hIdx} className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 font-medium">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 4. TẠI SAO CHỌN TÔI? */}
      {/* ============================================ */}
      <section className="section bg-gradient-to-b from-blue-50/60 to-white">
        <div className="container-x flex flex-col gap-10 md:gap-14">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
            <h2 className="section-title">
              Tại sao chọn <span className="text-gradient">ThangDz?</span>
            </h2>
            <p className="section-lead">
              Không chỉ là người viết code — tôi là đối tác đồng hành cùng bạn từ ý tưởng đến sản phẩm hoàn chỉnh.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: <Award className="w-6 h-6" />, title: 'Kinh nghiệm thực chiến', desc: 'Đã triển khai hàng chục dự án AI, Chatbot và Web App cho đa dạng ngành nghề — từ bán lẻ, giáo dục đến dịch vụ.' },
              { icon: <HeadphonesIcon className="w-6 h-6" />, title: 'Hỗ trợ tận tâm 24/7', desc: 'Luôn sẵn sàng hỗ trợ kỹ thuật, giải đáp thắc mắc và xử lý sự cố nhanh chóng, không để bạn chờ đợi.' },
              { icon: <Settings className="w-6 h-6" />, title: 'Tùy chỉnh theo nhu cầu', desc: 'Không có giải pháp "một cho tất cả" — mỗi dự án đều được thiết kế riêng, phù hợp chính xác với bài toán của bạn.' },
              { icon: <Zap className="w-6 h-6" />, title: 'Công nghệ AI tiên tiến', desc: 'Sử dụng GPT-4o, Claude, Gemini, n8n, Make và các công cụ AI hàng đầu thế giới để tạo ra sản phẩm chất lượng cao.' },
              { icon: <Heart className="w-6 h-6" />, title: 'Đồng hành cùng bạn', desc: 'Lắng nghe nhu cầu và tư vấn giải pháp phù hợp cho cá nhân và doanh nghiệp.' },
              { icon: <Users className="w-6 h-6" />, title: 'Bàn giao đầy đủ & đào tạo', desc: 'Bàn giao toàn bộ source code, tài liệu hướng dẫn và đào tạo sử dụng — đảm bảo bạn làm chủ sản phẩm 100%.' },
            ].map((item, idx) => (
              <div key={idx} className="card-lift flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/70 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/60 group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-bold text-slate-800">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 5. DỊCH VỤ NỔI BẬT (API data) */}
      {/* ============================================ */}
      <section className="section bg-white">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <h2 className="section-title">Dịch vụ & <span className="text-gradient">Giải pháp</span></h2>
              <p className="text-slate-500 text-sm mt-2">Các gói giải pháp chất lượng cao được thiết kế chi tiết cho từng nhu cầu cụ thể.</p>
            </div>
            <Link href="/giai-phap" className="text-blue-500 text-sm font-semibold flex items-center gap-1 hover:text-blue-700 transition-colors">
              <span>Xem tất cả dịch vụ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="glass-panel h-80 animate-pulse bg-blue-50/50" />
              ))}
            </div>
          ) : services.length === 0 ? (
            <EmptyState text="Danh sách dịch vụ đang được cập nhật." href="/giai-phap" cta="Xem trang giải pháp" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {services.map((service) => (
                <div key={service.id} className="glass-panel card-lift p-6 flex flex-col justify-between sm:min-h-[320px]">
                  <div className="flex flex-col gap-4">
                    <div className="p-3 bg-blue-50 text-blue-500 w-12 h-12 rounded-xl flex items-center justify-center">
                      <Code className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 hover:text-blue-600 transition-colors">
                      <Link href={`/giai-phap/${service.slug}`}>{service.name}</Link>
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                      {service.short_description}
                    </p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-end">
                    <Link href={`/giai-phap/${service.slug}`} className="glow-btn py-2.5 px-5 text-xs">
                      <span>Xem chi tiết</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================================ */}
      {/* 6. QUY TRÌNH TRIỂN KHAI */}
      {/* ============================================ */}
      <section id="quy-trinh" className="section bg-blue-50/40 scroll-mt-20">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
            <h2 className="section-title">Quy Trình <span className="text-gradient">Triển Khai</span></h2>
            <p className="section-lead">
              Quy trình làm việc 4 bước tinh gọn và tối ưu giúp bạn nhanh chóng tích hợp AI & Tự động hóa vào vận hành.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                step: '01',
                title: 'Khảo sát & Tư vấn',
                desc: 'Phân tích quy trình hiện tại, tìm ra điểm nghẽn và xác định khâu có thể ứng dụng AI để tối ưu chi phí & thời gian.',
                color: 'from-blue-400 to-blue-600'
              },
              {
                step: '02',
                title: 'Thiết kế giải pháp',
                desc: 'Xây dựng kiến trúc chatbot AI, luồng tự động hóa và lựa chọn mô hình AI (GPT-4o, Claude) phù hợp nhất.',
                color: 'from-blue-500 to-indigo-500'
              },
              {
                step: '03',
                title: 'Triển khai & Tích hợp',
                desc: 'Lập trình, thiết lập hệ thống, kết nối API và đưa trợ lý AI hoạt động trực tiếp trên Zalo, Telegram, Website.',
                color: 'from-indigo-400 to-blue-500'
              },
              {
                step: '04',
                title: 'Bàn giao & Đào tạo',
                desc: 'Hướng dẫn sử dụng chi tiết, đào tạo nhân sự làm chủ công nghệ và hỗ trợ kỹ thuật bảo trì liên tục 24/7.',
                color: 'from-blue-500 to-sky-400'
              }
            ].map((item, idx) => (
              <div key={idx} className="glass-panel card-lift p-6 pl-7 relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${item.color} rounded-r-full`} />
                <div className="text-4xl font-black text-gradient opacity-30 group-hover:opacity-100 transition-opacity duration-300 mb-3">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 7. BÀI VIẾT & HƯỚNG DẪN */}
      {/* ============================================ */}
      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Tin tức */}
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold">Tin tức công nghệ</h2>
              <Link href="/tin-tuc" className="text-blue-500 text-sm font-semibold hover:text-blue-700 transition-colors">Xem tất cả</Link>
            </div>
            <div className="flex flex-col gap-4">
              {!loading && posts.length === 0 && <EmptyState text="Chưa có bài viết mới." href="/tin-tuc" cta="Đến trang tin tức" />}
              {posts.map((post) => (
                <div key={post.id} className="glass-panel card-lift p-5 sm:p-6 flex flex-col gap-3">
                  <span className="text-xs text-blue-500 font-semibold uppercase tracking-wider">{post.category}</span>
                  <h3 className="text-lg font-bold text-slate-800 hover:text-blue-600 transition-colors">
                    <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                    {post.summary}
                  </p>
                  <div className="flex justify-between items-center text-xs text-slate-400 mt-2">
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
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold">Hướng dẫn lập trình</h2>
              <Link href="/huong-dan" className="text-blue-500 text-sm font-semibold hover:text-blue-700 transition-colors">Xem tất cả</Link>
            </div>
            <div className="flex flex-col gap-4">
              {!loading && guides.length === 0 && <EmptyState text="Chưa có bài hướng dẫn mới." href="/huong-dan" cta="Đến trang hướng dẫn" />}
              {guides.map((guide) => (
                <div key={guide.id} className="glass-panel card-lift overflow-hidden flex flex-col">
                  {guide.thumbnail_url && (
                    <Link href={`/huong-dan/${guide.slug}`} className="block aspect-[16/9] overflow-hidden bg-blue-50/50">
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
                  <div className="flex flex-col gap-3 p-5 sm:p-6">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-blue-500 font-semibold uppercase tracking-wider">{guide.category}</span>
                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full border border-blue-100">{guide.level}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 hover:text-blue-600 transition-colors">
                    <Link href={`/huong-dan/${guide.slug}`}>{guide.title}</Link>
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                    {guide.summary}
                  </p>
                  <div className="flex justify-between items-center text-xs text-slate-400 mt-2">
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
        </div>
      </section>

      {/* ============================================ */}
      {/* 8. FAQ */}
      {/* ============================================ */}
      <section id="faq" className="section bg-blue-50/40 scroll-mt-20">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
            <h2 className="section-title">Câu Hỏi <span className="text-gradient">Thường Gặp</span></h2>
            <p className="section-lead">
              Giải đáp một số thắc mắc phổ biến về dịch vụ tư vấn triển khai AI & Chuyển đổi số.
            </p>
          </div>

          <div className="max-w-3xl mx-auto w-full flex flex-col gap-3 sm:gap-4">
            {[
              {
                q: 'Làm thế nào để bắt đầu triển khai Chatbot AI & Tự động hóa?',
                a: 'Bạn có thể đặt lịch tư vấn 1-on-1 để trao đổi về nhu cầu và tìm hiểu giải pháp phù hợp.'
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
              <details key={idx} className="faq-item group glass-panel !rounded-2xl overflow-hidden" open={idx === 0}>
                <summary className="flex items-start justify-between gap-4 p-5 sm:p-6">
                  <h3 className="text-[0.95rem] sm:text-base md:text-lg font-bold text-slate-800 group-open:text-blue-700 leading-snug">
                    {item.q}
                  </h3>
                  <span className="faq-icon mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 text-lg font-bold leading-none transition-all duration-300">+</span>
                </summary>
                <p className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 text-slate-600 text-sm sm:text-[0.95rem] leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 9. ĐẶT LỊCH TƯ VẤN */}
      {/* ============================================ */}
      <section id="dat-lich-meet" className="section bg-gradient-to-b from-white via-blue-50/45 to-white scroll-mt-20">
        <div className="container-x flex flex-col gap-8 md:gap-10">
          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4">
            <span className="eyebrow">
              <Calendar className="w-3.5 h-3.5" />
              Lịch tư vấn cá nhân
            </span>
            <h2 className="section-title">Đặt Lịch <span className="text-gradient">Tư Vấn 1-1</span></h2>
            <p className="section-lead">
              Trao đổi trực tiếp về bài toán AI, chatbot, web app hoặc tự động hóa của bạn. Chọn khung giờ phù hợp, tôi sẽ xác nhận lại qua Email/Zalo.
            </p>
          </div>

          <div className="relative overflow-hidden max-w-5xl mx-auto w-full rounded-3xl border border-blue-100 bg-white shadow-[0_24px_80px_rgba(37,99,235,0.10)]">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600" />
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.6fr]">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-800 p-6 sm:p-8 md:p-10 text-white">
                <div className="relative z-10 flex h-full flex-col justify-between gap-10">
                  <div className="flex flex-col gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                      <HeadphonesIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Buổi tư vấn tập trung vào kết quả</h3>
                      <p className="mt-3 text-sm leading-relaxed text-blue-50/90">
                        Tôi sẽ xem trước nhu cầu, hỏi đúng trọng tâm và gợi ý hướng triển khai thực tế để bạn có bước tiếp theo rõ ràng.
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-3 text-sm text-blue-50/95">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-cyan-200" />
                      <span>Online qua Meet/Zoom hoặc gặp trực tiếp tại Hà Nội</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-cyan-200" />
                      <span>Phản hồi xác nhận lịch trong vòng 24 giờ</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-cyan-200" />
                      <span>Ưu tiên giải pháp triển khai được, không nói chung chung</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative p-5 sm:p-8 md:p-10">

            {submitSuccess ? (
              <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Gửi Yêu Cầu Thành Công!</h3>
                <p className="text-slate-500 max-w-md text-sm leading-relaxed">
                  Cảm ơn bạn. Tôi đã nhận được yêu cầu đặt lịch hẹn của bạn và sẽ phản hồi, xác nhận qua Email/Zalo sớm nhất trong vòng 24 giờ tới.
                </p>
                <button 
                  onClick={() => setSubmitSuccess(false)}
                  className="mt-6 text-xs text-blue-500 hover:text-blue-700 font-semibold border-b border-blue-300 pb-0.5 hover:border-blue-500 transition-colors"
                >
                  Đặt thêm một lịch hẹn khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-5 relative z-10">
                {submitError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl flex items-start gap-3 text-sm">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="mb-1 flex flex-col gap-1">
                  <h3 className="text-xl font-bold text-slate-900">Thông tin đặt lịch</h3>
                  <p className="text-sm text-slate-500">Điền vài thông tin cơ bản để tôi chuẩn bị nội dung tư vấn phù hợp nhất.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Họ tên */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="full_name" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Họ và tên của bạn</label>
                    <input
                      type="text"
                      id="full_name"
                      name="full_name"
                      required
                      value={bookingForm.full_name}
                      onChange={handleBookingChange}
                      placeholder="Ví dụ: Nguyễn Văn A"
                      className="h-12 bg-slate-50/70 border border-slate-200 rounded-xl px-4 text-base sm:text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Địa chỉ Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={bookingForm.email}
                      onChange={handleBookingChange}
                      placeholder="example@gmail.com"
                      className="h-12 bg-slate-50/70 border border-slate-200 rounded-xl px-4 text-base sm:text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 transition-all"
                    />
                  </div>

                  {/* Số điện thoại */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Số điện thoại / Zalo</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={bookingForm.phone}
                      onChange={handleBookingChange}
                      placeholder="Ví dụ: 0987654321"
                      className="h-12 bg-slate-50/70 border border-slate-200 rounded-xl px-4 text-base sm:text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 transition-all"
                    />
                  </div>

                  {/* Hình thức */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="meeting_type" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Hình thức gặp mặt</label>
                    <select
                      id="meeting_type"
                      name="meeting_type"
                      value={bookingForm.meeting_type}
                      onChange={handleBookingChange}
                      className="h-12 bg-slate-50/70 border border-slate-200 rounded-xl px-4 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 transition-all cursor-pointer"
                    >
                      <option value="online">Online (Qua Google Meet/Zoom)</option>
                      <option value="offline">Offline (Gặp mặt trực tiếp)</option>
                    </select>
                  </div>

                  {/* Chủ đề tư vấn */}
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label htmlFor="topic" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Chủ đề cần tư vấn</label>
                    <select
                      id="topic"
                      name="topic"
                      value={bookingForm.topic}
                      onChange={handleBookingChange}
                      className="h-12 bg-slate-50/70 border border-slate-200 rounded-xl px-4 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 transition-all cursor-pointer"
                    >
                      <option value="Tư vấn ứng dụng AI & Tối ưu quy trình Doanh nghiệp">Tư vấn ứng dụng AI & Tối ưu quy trình Doanh nghiệp (Enterprise AI)</option>
                      <option value="Thiết kế & Tích hợp Chatbot AI chăm sóc khách hàng">Thiết kế & Tích hợp Chatbot AI chăm sóc khách hàng (AI Chatbots)</option>
                      <option value="Chuyển đổi số & Tự động hóa phòng ban/quy trình">Chuyển đổi số & Tự động hóa phòng ban/quy trình (Automation)</option>
                      <option value="Đào tạo kỹ năng ứng dụng AI cho Cá nhân/Tổ chức">Đào tạo kỹ năng ứng dụng AI cho Cá nhân/Tổ chức (AI Training)</option>
                      <option value="Thiết kế Web App & Công cụ trực tuyến">Thiết kế Web App & Công cụ trực tuyến (Web Development)</option>
                      <option value="Yêu cầu tư vấn khác">Yêu cầu tư vấn khác (Khác)</option>
                    </select>
                  </div>

                  {/* Ngày hẹn mong muốn */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="meet_date" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Ngày hẹn mong muốn</label>
                    <input
                      type="date"
                      id="meet_date"
                      name="meet_date"
                      required
                      value={bookingForm.meet_date}
                      onChange={handleBookingChange}
                      className="h-12 bg-slate-50/70 border border-slate-200 rounded-xl px-4 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 transition-all cursor-pointer"
                    />
                  </div>

                  {/* Khung giờ mong muốn */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="meet_time" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Khung giờ mong muốn</label>
                    <select
                      id="meet_time"
                      name="meet_time"
                      value={bookingForm.meet_time}
                      onChange={handleBookingChange}
                      className="h-12 bg-slate-50/70 border border-slate-200 rounded-xl px-4 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 transition-all cursor-pointer"
                    >
                      <option value="Sáng (8h00 - 11h30)">Sáng (8h00 - 11h30)</option>
                      <option value="Chiều (13h30 - 17h00)">Chiều (13h30 - 17h00)</option>
                      <option value="Tối (19h00 - 21h30)">Tối (19h00 - 21h30)</option>
                    </select>
                  </div>
                </div>

                {/* Ghi chú */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="note" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Mô tả chi tiết nhu cầu của bạn</label>
                  <textarea
                    id="note"
                    name="note"
                    rows={4}
                    value={bookingForm.note}
                    onChange={handleBookingChange}
                    placeholder="Ghi rõ chi tiết về dự án của bạn hoặc nội dung bạn cần trao đổi để tôi chuẩn bị tài liệu tốt nhất..."
                    className="bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-base sm:text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 transition-all resize-y min-h-[112px]"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl bg-blue-50/70 px-4 py-4 mt-2">
                  <p className="text-xs leading-relaxed text-slate-500 sm:max-w-xs">
                    Sau khi gửi, tôi sẽ kiểm tra thông tin và liên hệ xác nhận lịch phù hợp nhất.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="glow-btn px-8 py-3.5 text-sm font-semibold flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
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
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 10. Ý KIẾN KHÁCH HÀNG */}
      {/* ============================================ */}
      <section className="section bg-blue-50/40">
        <div className="container-x">
          <div className="glass-panel p-6 sm:p-10 md:p-14 flex flex-col items-center text-center gap-8 relative overflow-hidden bg-gradient-to-br from-blue-50/50 to-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-100/15 rounded-full blur-3xl" />
            
            <div className="flex gap-1 text-amber-400">
              {[1,2,3,4,5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
            </div>
            <blockquote className="text-base sm:text-lg md:text-xl font-medium text-slate-600 max-w-3xl italic leading-relaxed relative z-10">
              &quot;Khóa học Next.js của anh Thắng được xây dựng cực kỳ thực chiến, chỉ bảo tận tình từ khâu viết code backend đến cấu hình deploy server Ubuntu. Mình đã tự tin xây dựng và vận hành dự án thực tế ngay sau khi học.&quot;
            </blockquote>
            <div>
              <cite className="not-italic font-bold text-slate-800 text-base">Hoàng Văn Nam</cite>
              <p className="text-xs text-slate-400 mt-0.5">Học viên khóa học Next.js & Full-stack</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function EmptyState({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
        <Sparkles className="h-5 w-5" />
      </div>
      <p className="text-sm text-slate-500">{text}</p>
      <Link href={href} className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
        {cta} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
