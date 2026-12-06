// frontend/src/components/Navbar.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, User, LogOut, Shield, ArrowRight, ChevronRight, ChevronDown } from 'lucide-react';
import { api } from '@/lib/api';
import { navItems, type NavItem, type NavChild } from '@/lib/navigation';

function ComingSoonBadge() {
  return (
    <span className="shrink-0 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-600">
      Sắp ra mắt
    </span>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  // Close desktop dropdown on outside click / Escape
  useEffect(() => {
    if (!openDropdown) return;
    const onDown = (e: MouseEvent) => {
      if (!desktopNavRef.current?.contains(e.target as Node)) setOpenDropdown(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenDropdown(null);
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [openDropdown]);

  // Lock body scroll while mobile menu is open + close on Escape / desktop resize
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [isOpen]);

  const openOnHover = (name: string) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setOpenDropdown(name);
  };

  const closeOnLeave = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const closeAll = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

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
    closeAll();
    if (pathname === '/') {
      scrollToId('dat-lich-meet');
    } else {
      router.push('/#dat-lich-meet');
    }
  };

  const handleLinkClick = (link: NavItem | NavChild) => (e: React.MouseEvent) => {
    if ('comingSoon' in link && link.comingSoon) {
      e.preventDefault();
      return;
    }
    closeAll();
    if ('isScroll' in link && link.isScroll && pathname === '/') {
      e.preventDefault();
      scrollToId(link.path.replace('/#', ''));
    }
  };

  const isActive = (path: string) => {
    const base = path.split('?')[0];
    return !base.includes('#') && (pathname === base || (base !== '/' && pathname.startsWith(base + '/')));
  };

  const isGroupActive = (item: NavItem) =>
    isActive(item.path) || !!item.children?.some((c) => !c.comingSoon && isActive(c.path));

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
          <div
            ref={desktopNavRef}
            className="hidden xl:flex items-center gap-1 rounded-full border border-slate-200/70 bg-white/70 p-1 shadow-sm"
          >
            {navItems.map((item) => {
              const active = isGroupActive(item);
              const pillClass = `px-3.5 2xl:px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                active
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
              }`;

              if (!item.children) {
                return (
                  <Link key={item.path} href={item.path} onClick={handleLinkClick(item)} className={pillClass}>
                    {item.name}
                  </Link>
                );
              }

              const open = openDropdown === item.name;
              const wide = item.children.length > 3;
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => openOnHover(item.name)}
                  onMouseLeave={closeOnLeave}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(open ? null : item.name)}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    className={`${pillClass} inline-flex items-center gap-1 cursor-pointer`}
                  >
                    {item.name}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                  </button>

                  <div
                    className={`absolute left-0 top-full pt-3 transition-all duration-200 ${
                      open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
                    }`}
                  >
                    <div
                      role="menu"
                      className={`rounded-2xl border border-slate-200/80 bg-white p-2 shadow-2xl shadow-slate-900/10 ${
                        wide ? 'grid grid-cols-2 gap-1 w-[34rem]' : 'flex flex-col gap-1 w-72'
                      }`}
                    >
                      {item.children.map((child) => {
                        const childActive = !child.comingSoon && !child.path.includes('?') && pathname === child.path;
                        return (
                          <Link
                            key={child.path}
                            href={child.path}
                            role="menuitem"
                            aria-disabled={child.comingSoon || undefined}
                            onClick={handleLinkClick(child)}
                            className={`group/item flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                              child.comingSoon ? 'cursor-default opacity-75' : childActive ? 'bg-blue-50' : 'hover:bg-slate-50'
                            }`}
                          >
                            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${child.comingSoon ? 'bg-slate-300' : 'bg-blue-500'}`} />
                            <span className="flex min-w-0 flex-col">
                              <span className={`flex items-center gap-2 text-sm font-semibold ${child.comingSoon ? 'text-slate-500' : 'text-slate-800 group-hover/item:text-blue-700'}`}>
                                {child.name}
                                {child.comingSoon && <ComingSoonBadge />}
                              </span>
                              {child.desc && <span className="mt-0.5 text-xs leading-snug text-slate-400">{child.desc}</span>}
                            </span>
                          </Link>
                        );
                      })}
                      {item.path === '/giai-phap' && (
                        <Link
                          href="/giai-phap"
                          onClick={closeAll}
                          className={`${wide ? 'col-span-2' : ''} mt-1 flex items-center justify-between rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 text-sm font-semibold text-blue-700 hover:from-blue-100 hover:to-indigo-100`}
                        >
                          Xem tất cả giải pháp
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden xl:flex items-center gap-2 shrink-0">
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
          <div className="flex xl:hidden items-center gap-2">
            <button onClick={handleScrollToMeet} className="hidden sm:inline-flex glow-btn text-xs !py-2 !px-4">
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
        className={`xl:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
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
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const active = isGroupActive(item);
                const rowClass = `flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                  active
                    ? 'bg-blue-50 text-blue-700 border border-blue-100'
                    : 'text-slate-700 border border-transparent hover:bg-slate-50'
                }`;

                if (!item.children) {
                  return (
                    <Link key={item.path} href={item.path} onClick={handleLinkClick(item)} className={rowClass}>
                      <span>{item.name}</span>
                      <ChevronRight className={`w-4 h-4 ${active ? 'text-blue-500' : 'text-slate-300'}`} />
                    </Link>
                  );
                }

                const expanded = mobileGroup === item.name;
                return (
                  <div key={item.path} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setMobileGroup(expanded ? null : item.name)}
                      aria-expanded={expanded}
                      className={`${rowClass} cursor-pointer`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180 text-blue-500' : 'text-slate-400'}`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${
                        expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="ml-4 mt-1 mb-2 grid grid-cols-1 sm:grid-cols-2 gap-1 border-l-2 border-blue-100 pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
                              href={child.path}
                              aria-disabled={child.comingSoon || undefined}
                              tabIndex={expanded ? undefined : -1}
                              onClick={handleLinkClick(child)}
                              className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-[0.95rem] font-medium ${
                                child.comingSoon
                                  ? 'text-slate-400 cursor-default'
                                  : 'text-slate-600 hover:bg-slate-50 hover:text-blue-700'
                              }`}
                            >
                              <span>{child.name}</span>
                              {child.comingSoon && <ComingSoonBadge />}
                            </Link>
                          ))}
                          {item.path === '/giai-phap' && (
                            <Link
                              href="/giai-phap"
                              tabIndex={expanded ? undefined : -1}
                              onClick={closeAll}
                              className="flex items-center gap-1 rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold text-blue-600"
                            >
                              Xem tất cả <ArrowRight className="w-4 h-4" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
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
                <Link href="/tai-khoan?tab=login" onClick={() => setIsOpen(false)} className="secondary-btn w-full !py-3">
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
