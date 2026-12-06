// frontend/src/lib/navigation.ts
// Cấu hình menu dùng chung cho Navbar và trang Giải pháp.

export type SolutionCategory = {
  slug: string;
  name: string;
  desc: string;
};

/**
 * Danh mục giải pháp. `slug` cũng là giá trị `service_type` của dịch vụ
 * trong trang quản trị để dịch vụ hiện đúng danh mục.
 */
export const solutionCategories: SolutionCategory[] = [
  { slug: 'tu-van-doanh-nghiep', name: 'Tư vấn Doanh nghiệp', desc: 'Chiến lược AI, tự động hóa vận hành' },
  { slug: 'tu-van-ca-nhan', name: 'Tư vấn Cá nhân', desc: 'Mentoring 1-1, ứng dụng AI vào công việc' },
  { slug: 'tool', name: 'Tool', desc: 'Công cụ AI dùng ngay, bản quyền theo key' },
  { slug: 'template', name: 'Template', desc: 'Mẫu website, landing page, dashboard' },
  { slug: 'workflow', name: 'Workflow', desc: 'Quy trình n8n / Make dựng sẵn' },
  { slug: 'prompt', name: 'Prompt', desc: 'Bộ prompt tối ưu theo từng nghiệp vụ' },
];

export type NavChild = {
  name: string;
  path: string;
  desc?: string;
  comingSoon?: boolean;
};

export type NavItem = {
  name: string;
  path: string;
  isScroll?: boolean;
  children?: NavChild[];
};

export const navItems: NavItem[] = [
  {
    name: 'Giới thiệu',
    path: '/gioi-thieu',
    children: [
      { name: 'Giới thiệu bản thân', path: '/gioi-thieu', desc: 'Con người phía sau công nghệ' },
      { name: 'Portfolio', path: '/portfolio', desc: 'Các dự án đã thực hiện', comingSoon: true },
    ],
  },
  {
    name: 'Giải pháp',
    path: '/giai-phap',
    children: [
      ...solutionCategories.map((c) => ({
        name: c.name,
        path: `/giai-phap?danh-muc=${c.slug}`,
        desc: c.desc,
      })),
    ],
  },
  { name: 'Quy trình', path: '/#quy-trinh', isScroll: true },
  { name: 'FAQ', path: '/#faq', isScroll: true },
  { name: 'Hướng dẫn', path: '/huong-dan' },
  { name: 'Tin tức', path: '/tin-tuc' },
];
