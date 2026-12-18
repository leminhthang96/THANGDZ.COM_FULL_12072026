// frontend/src/app/admin/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api, Post, Guide, User } from '@/lib/api';
import { Shield, BarChart3, BookOpen, Plus, Trash2, Globe, Loader2 } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();

  const [isAdmin, setIsAdmin] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState('stats');
  const [loading, setLoading] = useState(true);

  // Data States
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);

  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostSummary, setNewPostSummary] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Tech News');

  const [newGuideTitle, setNewGuideTitle] = useState('');
  const [newGuideSummary, setNewGuideSummary] = useState('');
  const [newGuideContent, setNewGuideContent] = useState('');
  const [newGuideCategory, setNewGuideCategory] = useState('Backend');
  const [newGuideLevel, setNewGuideLevel] = useState('beginner');

  // Load Admin status
  useEffect(() => {
    const role = localStorage.getItem('role');
    const token = localStorage.getItem('token');
    
    if (!token || role !== 'admin') {
      router.push('/tai-khoan?tab=login');
    } else {
      setIsAdmin(true);
      loadDashboardData();
    }
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [statsData, usersData, postsData, guidesData] = await Promise.all([
        api.getAdminStats(),
        api.getAdminUsers(),
        api.getAdminPosts(),
        api.getAdminGuides()
      ]);
      setStats(statsData);
      setUsers(usersData);
      setPosts(postsData);
      setGuides(guidesData);
    } catch (err) {
      console.error('Loi khi tai du lieu quan tri:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create Post
  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createAdminPost({
        title: newPostTitle,
        summary: newPostSummary,
        content: newPostContent,
        category: newPostCategory,
        status: 'published' // Auto publish in admin panel
      });
      alert('Đã tạo và đăng bài viết thành công!');
      setNewPostTitle('');
      setNewPostSummary('');
      setNewPostContent('');
      loadDashboardData();
    } catch (err: any) {
      alert(err.message || 'Lỗi khi tạo bài viết.');
    }
  };

  // Create Guide
  const handleCreateGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createAdminGuide({
        title: newGuideTitle,
        summary: newGuideSummary,
        content: newGuideContent,
        category: newGuideCategory,
        level: newGuideLevel,
        status: 'published' // Auto publish in admin panel
      });
      alert('Đã tạo và đăng hướng dẫn thành công!');
      setNewGuideTitle('');
      setNewGuideSummary('');
      setNewGuideContent('');
      loadDashboardData();
    } catch (err: any) {
      alert(err.message || 'Lỗi khi tạo hướng dẫn.');
    }
  };

  // Delete Handlers
  const handleDeletePost = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa bài viết này?')) return;
    try {
      await api.deleteAdminPost(id);
      loadDashboardData();
    } catch (err: any) {
      alert(err.message || 'Lỗi khi xóa bài viết.');
    }
  };

  const handleDeleteGuide = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa hướng dẫn này?')) return;
    try {
      await api.deleteAdminGuide(id);
      loadDashboardData();
    } catch (err: any) {
      alert(err.message || 'Lỗi khi xóa hướng dẫn.');
    }
  };

  if (!isAdmin || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  const menuItems = [
    { id: 'stats', name: 'Tổng quan số liệu', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'posts', name: 'Đăng bài blog', icon: <Globe className="w-4 h-4" /> },
    { id: 'guides', name: 'Đăng tài liệu hướng dẫn', icon: <BookOpen className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 flex flex-col gap-4">
        <div className="glass-panel p-6 flex items-center gap-3">
          <Shield className="w-6 h-6 text-indigo-500" />
          <div>
            <h2 className="text-slate-900 font-bold text-sm">Quản trị Admin</h2>
            <p className="text-[10px] text-slate-500 mt-0.5">Trang cá nhân ThangDz</p>
          </div>
        </div>

        <div className="glass-panel p-4 flex flex-col gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSubTab(item.id)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left text-xs font-semibold cursor-pointer transition-colors border-none ${
                activeSubTab === item.id 
                  ? 'bg-blue-600 text-slate-950 font-bold' 
                  : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Backoffice Panel */}
      <main className="flex-1">
        {/* TAB 1: OVERVIEW STATS */}
        {activeSubTab === 'stats' && stats && (
          <div className="flex flex-col gap-8">
            <h2 className="text-2xl font-bold text-slate-900">Số liệu thống kê</h2>
            
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-panel p-5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Thành viên</span>
                <div className="text-lg font-extrabold text-slate-900 mt-1.5">{stats.total_users} users</div>
              </div>
              <div className="glass-panel p-5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Bài viết</span>
                <div className="text-lg font-extrabold text-slate-900 mt-1.5">{stats.total_posts} bài</div>
              </div>
              <div className="glass-panel p-5">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Hướng dẫn</span>
                <div className="text-lg font-extrabold text-slate-900 mt-1.5">{stats.total_guides} bài</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: POSTS BACKOFFICE */}
        {activeSubTab === 'posts' && (
          <div className="flex flex-col gap-8">
            <h2 className="text-2xl font-bold text-slate-900">Đăng bài tin tức công nghệ</h2>
            
            <div className="glass-panel p-6">
              <h3 className="text-slate-900 font-bold mb-4 text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" /><span>Tạo bài viết mới</span></h3>
              <form onSubmit={handleCreatePost} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-400">Tiêu đề</label>
                    <input type="text" value={newPostTitle} onChange={e => setNewPostTitle(e.target.value)} required className="form-input" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-400">Danh mục</label>
                    <input type="text" value={newPostCategory} onChange={e => setNewPostCategory(e.target.value)} required className="form-input" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400">Tóm tắt ngắn</label>
                  <input type="text" value={newPostSummary} onChange={e => setNewPostSummary(e.target.value)} required className="form-input" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400">Nội dung chi tiết (Markdown hoặc Văn bản)</label>
                  <textarea rows={6} value={newPostContent} onChange={e => setNewPostContent(e.target.value)} required className="form-input py-3" />
                </div>
                <button type="submit" className="glow-btn justify-center text-xs py-3 mt-2">Đăng bài viết công khai</button>
              </form>
            </div>

            {/* Posts list */}
            <div className="flex flex-col gap-4">
              <h3 className="text-slate-900 font-bold text-sm">Bài viết đã đăng</h3>
              {posts.map((p) => (
                <div key={p.id} className="glass-panel p-4 flex items-center justify-between text-xs gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-slate-900 text-sm">{p.title}</span>
                    <span className="text-slate-500 uppercase tracking-widest text-[9px]">{p.category} &bull; {new Date(p.created_at).toLocaleDateString('vi-VN')}</span>
                  </div>
                  <button onClick={() => handleDeletePost(p.id)} className="text-rose-400 hover:text-rose-300 cursor-pointer bg-transparent border-none">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: GUIDES BACKOFFICE */}
        {activeSubTab === 'guides' && (
          <div className="flex flex-col gap-8">
            <h2 className="text-2xl font-bold text-slate-900">Đăng tài liệu & hướng dẫn lập trình</h2>
            
            <div className="glass-panel p-6">
              <h3 className="text-slate-900 font-bold mb-4 text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" /><span>Tạo tài liệu hướng dẫn mới</span></h3>
              <form onSubmit={handleCreateGuide} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1 md:col-span-2">
                    <label className="text-xs text-slate-400">Tiêu đề bài hướng dẫn</label>
                    <input type="text" value={newGuideTitle} onChange={e => setNewGuideTitle(e.target.value)} required className="form-input" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-400">Cấp độ</label>
                    <select value={newGuideLevel} onChange={e => setNewGuideLevel(e.target.value)} className="form-input">
                      <option value="beginner">Beginner (Cơ bản)</option>
                      <option value="intermediate">Intermediate (Trung cấp)</option>
                      <option value="advanced">Advanced (Nâng cao)</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-400">Danh mục (Ví dụ: Python, Next.js...)</label>
                    <input type="text" value={newGuideCategory} onChange={e => setNewGuideCategory(e.target.value)} required className="form-input" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-slate-400">Tóm tắt ngắn</label>
                    <input type="text" value={newGuideSummary} onChange={e => setNewGuideSummary(e.target.value)} required className="form-input" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400">Nội dung chi tiết tài liệu học tập</label>
                  <textarea rows={6} value={newGuideContent} onChange={e => setNewGuideContent(e.target.value)} required className="form-input py-3" />
                </div>
                <button type="submit" className="glow-btn justify-center text-xs py-3 mt-2">Đăng tải hướng dẫn công khai</button>
              </form>
            </div>

            {/* Guides list */}
            <div className="flex flex-col gap-4">
              <h3 className="text-slate-900 font-bold text-sm">Hướng dẫn hiện có</h3>
              {guides.map((g) => (
                <div key={g.id} className="glass-panel p-4 flex items-center justify-between text-xs gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-slate-900 text-sm">{g.title}</span>
                    <span className="text-slate-500 uppercase tracking-widest text-[9px]">{g.category} &bull; {g.level.toUpperCase()} &bull; {new Date(g.created_at).toLocaleDateString('vi-VN')}</span>
                  </div>
                  <button onClick={() => handleDeleteGuide(g.id)} className="text-rose-400 hover:text-rose-300 cursor-pointer bg-transparent border-none">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
