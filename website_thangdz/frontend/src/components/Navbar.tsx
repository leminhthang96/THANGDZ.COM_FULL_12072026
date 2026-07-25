// frontend/src/components/Navbar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, User, LogOut, Shield } from 'lucide-react';
import { api } from '@/lib/api';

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
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    api.logout();
    setIsLoggedIn(false);
    setUserRole(null);
    setIsOpen(false);
    router.push('/');
    router.refresh();
  };

  const handleScrollToMeet = (e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname === '/') {
      const element = document.getElementById('dat-lich-meet');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push('/#dat-lich-meet');
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Giới thiệu về Thắng', path: '/gioi-thieu' },
    { name: 'Giải pháp cung cấp', path: '/giai-phap' },
    { name: 'Quy trình', path: '/#quy-trinh', isScroll: true },
    { name: 'FAQ', path: '/#faq', isScroll: true },
    { name: 'Liên hệ', path: '/#dat-lich-meet', isScroll: true },
    { name: 'Hướng dẫn', path: '/huong-dan' },
    { name: 'Tin tức', path: '/tin-tuc' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-4 bg-slate-950/80 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform duration-300">
            T
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-tight text-white leading-none">
              Thắng AI
            </span>
            <span className="text-[9px] tracking-widest text-slate-400 uppercase font-semibold mt-1">
              Automation
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              const handleLinkClick = (e: React.MouseEvent) => {
                if (link.isScroll && pathname === '/') {
                  e.preventDefault();
                  const targetId = link.path.replace('/#', '');
                  const element = document.getElementById(targetId);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                  setIsOpen(false);
                }
              };
              return (
                <Link 
                  key={link.path} 
                  href={link.path}
                  onClick={handleLinkClick}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-cyan-400 ${
                    isActive ? 'text-cyan-400 font-semibold' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <button 
              onClick={handleScrollToMeet}
              className="text-xs bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium py-2 px-5 rounded-full shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              Đặt lịch Meet
            </button>
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                {userRole === 'admin' && (
                  <Link 
                    href="/admin"
                    className="flex items-center gap-1.5 text-xs bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3 py-1.5 rounded-full hover:bg-purple-500/30 transition-colors"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </Link>
                )}
                <Link 
                  href="/tai-khoan"
                  className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-cyan-400"
                >
                  <User className="w-4 h-4" />
                  <span>Hồ sơ</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-sm text-rose-400 hover:text-rose-300 cursor-pointer bg-transparent border-none"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link href="/tai-khoan?tab=login" className="glow-btn text-xs py-2 px-6">
                Đăng nhập
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-white focus:outline-none cursor-pointer bg-transparent border-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-950/95 border-b border-white/5 backdrop-blur-lg px-6 py-6 flex flex-col gap-6 shadow-2xl">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              const handleLinkClick = (e: React.MouseEvent) => {
                setIsOpen(false);
                if (link.isScroll && pathname === '/') {
                  e.preventDefault();
                  const targetId = link.path.replace('/#', '');
                  const element = document.getElementById(targetId);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              };
              return (
                <Link 
                  key={link.path} 
                  href={link.path}
                  onClick={handleLinkClick}
                  className={`text-lg font-medium transition-colors ${
                    isActive ? 'text-cyan-400' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="border-t border-white/5 pt-6 flex flex-col gap-4">
            <button 
              onClick={handleScrollToMeet}
              className="w-full text-center py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium rounded-full shadow-lg shadow-cyan-500/25 transition-all duration-300 cursor-pointer"
            >
              Đặt lịch Meet
            </button>
            {isLoggedIn ? (
              <div className="flex flex-col gap-4">
                {userRole === 'admin' && (
                  <Link 
                    href="/admin"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 text-purple-300"
                  >
                    <Shield className="w-5 h-5" />
                    <span>Admin Dashboard</span>
                  </Link>
                )}
                <Link 
                  href="/tai-khoan"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 text-slate-300"
                >
                  <User className="w-5 h-5" />
                  <span>Trang cá nhân</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-rose-400 w-full text-left bg-transparent border-none text-lg cursor-pointer"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            ) : (
              <Link 
                href="/tai-khoan?tab=login" 
                onClick={() => setIsOpen(false)}
                className="glow-btn text-center justify-center py-3"
              >
                Đăng nhập
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
