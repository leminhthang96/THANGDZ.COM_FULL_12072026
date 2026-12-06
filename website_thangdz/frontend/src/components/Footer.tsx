// frontend/src/components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    {
      label: 'Facebook cá nhân',
      href: 'https://www.facebook.com/thang.leminh.77920/',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      label: 'Zalo cá nhân',
      href: 'https://zalo.me/0389236260',
      icon: <span className="text-[11px] font-extrabold leading-none">Za</span>,
    },
    {
      label: 'Nhóm Zalo hỗ trợ cộng đồng',
      href: 'https://zalo.me/g/tqdteq297',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m8-4a4 4 0 10-8 0 4 4 0 008 0zm-8 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@minhthangAI',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.01 3.01 0 00-2.12-2.13C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.511a3.01 3.01 0 00-2.12 2.13C0 8.07 0 12 0 12s0 3.93.503 5.814a3.01 3.01 0 002.12 2.13c1.872.511 9.377.511 9.377.511s7.505 0 9.377-.511a3.01 3.01 0 002.12-2.13C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
    },
  ];

  return (
    <footer className="mt-auto border-t border-slate-200/60 bg-gradient-to-b from-white to-blue-50/60 pt-12 sm:pt-16 pb-8">
      <div className="container-x grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_1.2fr] gap-10 sm:gap-x-8 sm:gap-y-10">
        {/* Brand Column */}
        <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-bold text-white text-sm shadow-md shadow-blue-500/20">
              T
            </div>
            <span className="font-extrabold text-lg tracking-tight text-gradient">
              ThangDz
            </span>
          </Link>
          <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
            Chuyên gia tư vấn và triển khai giải pháp AI, Chatbot thông minh, Web App & công cụ tự động hóa cho doanh nghiệp, tổ chức và cá nhân.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={item.label}
                title={item.label}
                className="w-10 h-10 rounded-full bg-white shadow-sm border border-blue-100 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-slate-800 font-semibold text-sm uppercase tracking-wider">Liên kết</h4>
          <ul className="flex flex-col gap-3 text-sm text-slate-500">
            <li>
              <Link href="/gioi-thieu" className="hover:text-blue-600 transition-colors">Giới thiệu</Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-blue-600 transition-colors">Portfolio</Link>
            </li>
            <li>
              <Link href="/giai-phap" className="hover:text-blue-600 transition-colors">Giải pháp</Link>
            </li>
            <li>
              <Link href="/tin-tuc" className="hover:text-blue-600 transition-colors">Bài viết</Link>
            </li>
            <li>
              <Link href="/huong-dan" className="hover:text-blue-600 transition-colors">Hướng dẫn</Link>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-slate-800 font-semibold text-sm uppercase tracking-wider">Liên hệ</h4>
          <ul className="flex flex-col gap-3 text-sm text-slate-500">
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              <a href="https://www.facebook.com/thang.leminh.77920/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Facebook cá nhân</a>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-4 flex-shrink-0 text-center text-[11px] font-extrabold leading-none text-blue-400">Za</span>
              <a href="https://zalo.me/0389236260" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Zalo cá nhân</a>
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.01 3.01 0 00-2.12-2.13C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.511a3.01 3.01 0 00-2.12 2.13C0 8.07 0 12 0 12s0 3.93.503 5.814a3.01 3.01 0 002.12 2.13c1.872.511 9.377.511 9.377.511s7.505 0 9.377-.511a3.01 3.01 0 002.12-2.13C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              <a href="https://www.youtube.com/@minhthangAI" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Kênh YouTube</a>
            </li>
            <li className="mt-1">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-100 bg-white/70 p-3 shadow-sm shadow-blue-100/60">
                <div className="flex min-w-0 items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m8-4a4 4 0 10-8 0 4 4 0 008 0zm-8 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                  <div className="flex min-w-0 flex-col gap-1">
                    <a href="https://zalo.me/g/tqdteq297" target="_blank" rel="noopener noreferrer" className="font-medium leading-snug text-slate-600 transition-colors hover:text-blue-600">Nhóm Zalo hỗ trợ cộng đồng</a>
                    <span className="text-xs leading-snug text-slate-400">Quét QR để tham gia nhóm</span>
                  </div>
                </div>
                <a href="https://zalo.me/g/tqdteq297" target="_blank" rel="noopener noreferrer" className="block w-20 flex-shrink-0 rounded-lg border border-blue-100 bg-white p-1 shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md">
                  <img
                    src="/contact/zalo-community-qr.jpg"
                    alt="Mã QR nhóm Zalo hỗ trợ cộng đồng Minh Thắng AI"
                    className="h-auto w-full rounded-md"
                    loading="lazy"
                  />
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x"><div className="border-t border-slate-200/70 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3 text-center sm:text-left">
        <span>&copy; {currentYear} ThangDz — AI Solutions. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-500 transition-colors">Điều khoản sử dụng</a>
          <a href="#" className="hover:text-blue-500 transition-colors">Chính sách bảo mật</a>
        </div>
      </div></div>
    </footer>
  );
}
