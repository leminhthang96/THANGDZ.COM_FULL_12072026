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
    { name: 'Giới thiệu', path: '/gioi-thieu' },
    { name: 'Giải pháp', path: '/giai-phap' },
    { name: 'Quy trình', path: '/#quy-trinh', isScroll: true },
    { name: 'FAQ', path: '/#faq', isScroll: true },
    { name: 'Hướng dẫn', path: '/huong-dan' },
    { name: 'Tin tức', path: '/tin-tuc' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-3 bg-white/90 backdrop-blur-md border-b border-slate-200/60 shadow-sm shadow-blue-100/30' 
        : 'py-5 bg-white/60 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-bold text-white text-lg shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            T
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-tight text-slate-800 leading-none">
              ThangDz
            </span>
            <span className="text-[9px] tracking-widest text-blue-500 uppercase font-semibold mt-0.5">
              AI Solutions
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
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-blue-600 ${
                    isActive ? 'text-blue-600 font-semibold' : 'text-slate-500'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
            <button 
              onClick={handleScrollToMeet}
              className="text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-2.5 px-5 rounded-full shadow-md shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 cursor-pointer"
            >
              Liên hệ tư vấn
            </button>
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                {userRole === 'admin' && (
                  <Link 
                    href="/admin"
                    className="flex items-center gap-1.5 text-xs bg-blue-50 text-blue-600 border border-blue-200 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </Link>
                )}
                <Link 
                  href="/tai-khoan"
                  className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-600 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Hồ sơ</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-sm text-red-400 hover:text-red-500 cursor-pointer bg-transparent border-none"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link href="/tai-khoan?tab=login" className="glow-btn text-xs py-2 px-5">
                Đăng nhập
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-600 hover:text-blue-600 focus:outline-none cursor-pointer bg-transparent border-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/98 border-b border-slate-200 backdrop-blur-lg px-6 py-6 flex flex-col gap-6 shadow-xl shadow-blue-100/20">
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
                    isActive ? 'text-blue-600' : 'text-slate-600'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="border-t border-slate-100 pt-6 flex flex-col gap-4">
            <button 
              onClick={handleScrollToMeet}
              className="w-full text-center py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-full shadow-md shadow-blue-500/20 transition-all duration-300 cursor-pointer"
            >
              Liên hệ tư vấn
            </button>
            {isLoggedIn ? (
              <div className="flex flex-col gap-4">
                {userRole === 'admin' && (
                  <Link 
                    href="/admin"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 text-blue-600"
                  >
                    <Shield className="w-5 h-5" />
                    <span>Admin Dashboard</span>
                  </Link>
                )}
                <Link 
                  href="/tai-khoan"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 text-slate-600"
                >
                  <User className="w-5 h-5" />
                  <span>Trang cá nhân</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400 w-full text-left bg-transparent border-none text-lg cursor-pointer"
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
