'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { DashboardStats } from '@/types';
import { FileText, BookOpen, Users } from 'lucide-react';

// Website giờ chỉ là trang thông tin cá nhân: dashboard chỉ thống kê nội dung và người dùng.
export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const statsResponse = await api.getDashboardStats();
        setStats(statsResponse.data ?? statsResponse);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Không thể tải dữ liệu dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner size="lg" />;
  }

  if (error) {
    return (
      <div className="alert alert-error" style={{ marginTop: '2rem' }}>
        <span>{error}</span>
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      label: 'Bài viết đã đăng',
      value: (stats.total_posts ?? 0).toLocaleString('vi-VN'),
      icon: FileText,
      href: '/posts',
      bgColor: 'rgba(6, 182, 212, 0.15)',
      iconColor: '#06b6d4',
    },
    {
      label: 'Hướng dẫn đã đăng',
      value: (stats.total_guides ?? 0).toLocaleString('vi-VN'),
      icon: BookOpen,
      href: '/guides',
      bgColor: 'rgba(245, 158, 11, 0.15)',
      iconColor: '#f59e0b',
    },
    {
      label: 'Người dùng',
      value: (stats.total_users ?? 0).toLocaleString('vi-VN'),
      icon: Users,
      href: '/users',
      bgColor: 'rgba(34, 197, 94, 0.15)',
      iconColor: '#22c55e',
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-description">Tổng quan nội dung trên trang thông tin cá nhân ThangDz</p>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '1.5rem' }}>
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.href} className="stat-card">
              <div className="stat-card-icon" style={{ background: card.bgColor }}>
                <Icon size={22} color={card.iconColor} />
              </div>
              <div className="stat-card-content">
                <div className="stat-card-label">{card.label}</div>
                <div className="stat-card-value">{card.value}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
