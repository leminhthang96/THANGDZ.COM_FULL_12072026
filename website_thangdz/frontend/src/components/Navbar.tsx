// frontend/src/components/Navbar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, User, LogOut, Shield, ArrowRight, ChevronRight } from 'lucide-react';
import { api } from '@/lib/api';

const navLinks = [
  { name: 'Giới thiệu', path: '/gioi-thieu' },
  { name: 'Giải pháp', path: '/giai-phap' },
  { name: 'Quy trình', path: '/#quy-trinh', isScroll: true },
  { name: 'FAQ', path: '/#faq', isScroll: true },
  { name: 'Hướng dẫn', path: '/huong-dan' },
  { name: 'Tin tức', path: '/tin-tuc' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  // Load auth state
  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    setIsLoggedIn(!!token);
    setUserRole(role);
  }, [pathname]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll while mobile menu is open + close on Escape / desktop resize
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [isOpen]);

  const handleLogout = () => {
    api.logout();
    setIsLoggedIn(false);
    setUserRole(null);
    setIsOpen(false);
    router.push('/');
    router.refresh();
  };

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToMeet = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    if (pathname === '/') {
      scrollToId('dat-lich-meet');
    } else {
      router.push('/#dat-lich-meet');
    }
  };

  const handleLinkClick = (link: (typeof navLinks)[number]) => (e: React.MouseEvent) => {
    setIsOpen(false);
    if (link.isScroll && pathname === '/') {
      e.preventDefault();
      scrollToId(link.path.replace('/#', ''));
    }
  };

  const isActive = (path: string) =>
    !path.includes('#') && (pathname === path || (path !== '/' && pathname.startsWith(path + '/')));

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled || isOpen
            ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/70 shadow-[0_8px_30px_rgba(15,23,42,0.06)]'
            : 'bg-white/50 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="container-x flex h-16 sm:h-[4.5rem] items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0" aria-label="ThangDz - Trang chủ">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center font-extrabold text-white text-lg shadow-lg shadow-blue-500/25 group-hover:scale-105 group-hover:rotate-[-4deg] transition-transform duration-300">
              T
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-[1.05rem] tracking-tight text-slate-900 leading-none">
                ThangDz
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.18em] text-blue-600 uppercase font-bold mt-1">
                AI Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-slate-200/70 bg-white/70 p-1 shadow-sm">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={handleLinkClick(link)}
                  className={`px-3.5 xl:px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {isLoggedIn ? (
              <>
                {userRole === 'admin' && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-3 py-2 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </Link>
                )}
                <Link
                  href="/tai-khoan"
                  className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-blue-700 px-3 py-2 rounded-full hover:bg-blue-50 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Hồ sơ</span>
                </Link>
                <button
                  onClick={handleLogout}
                  aria-label="Đăng xuất"
                  title="Đăng xuất"
                  className="flex items-center justify-center w-9 h-9 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 cursor-pointer bg-transparent border-none transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <Link
                href="/tai-khoan?tab=login"
                className="text-sm font-semibold text-slate-600 hover:text-blue-700 px-3 py-2 rounded-full hover:bg-blue-50 transition-colors"
              >
                Đăng nhập
              </Link>
            )}
            <button onClick={handleScrollToMeet} className="glow-btn text-sm !py-2.5 !px-5">
              <span>Liên hệ tư vấn</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile / tablet actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={handleScrollToMeet}
              className="hidden sm:inline-flex glow-btn text-xs !py-2 !px-4"
            >
              Liên hệ tư vấn
            </button>
            <button
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={isOpen}
              className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white/80 text-slate-700 hover:text-blue-600 hover:border-blue-200 cursor-pointer transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile / tablet menu */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        <div
          className={`absolute left-0 right-0 top-16 sm:top-[4.5rem] max-h-[calc(100dvh-4rem)] overflow-y-auto bg-white border-b border-slate-200 shadow-2xl shadow-slate-900/10 transition-transform duration-300 ${
            isOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <div className="container-x py-5 sm:py-6 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={handleLinkClick(link)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                      active
                        ? 'bg-blue-50 text-blue-700 border border-blue-100'
                        : 'text-slate-700 border border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className={`w-4 h-4 ${active ? 'text-blue-500' : 'text-slate-300'}`} />
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-slate-100 pt-5 flex flex-col gap-3">
              {isLoggedIn ? (
                <div className="grid grid-cols-2 gap-2">
                  {userRole === 'admin' && (
                    <Link
                      href="/admin"
                      onClick={() => setIsOpen(false)}
                      className="col-span-2 flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700"
                    >
                      <Shield className="w-5 h-5" />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}
                  <Link
                    href="/tai-khoan"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-slate-700"
                  >
                    <User className="w-5 h-5" />
                    <span>Hồ sơ</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50/60 px-4 py-3 font-semibold text-red-500 cursor-pointer"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/tai-khoan?tab=login"
                  onClick={() => setIsOpen(false)}
                  className="secondary-btn w-full !py-3"
                >
                  <User className="w-4 h-4" />
                  Đăng nhập
                </Link>
              )}
              <button onClick={handleScrollToMeet} className="glow-btn w-full !py-3.5">
                <span>Liên hệ tư vấn miễn phí</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
