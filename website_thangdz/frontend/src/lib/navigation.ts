// frontend/src/lib/navigation.ts
// Cấu hình menu dùng chung cho Navbar.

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
      { name: 'Portfolio', path: '/portfolio', desc: 'Kinh nghiệm, dự án và chứng chỉ' },
    ],
  },
  { name: 'Dự án', path: '/portfolio#du-an' },
  { name: 'Hướng dẫn', path: '/huong-dan' },
  { name: 'Tin tức', path: '/tin-tuc' },
  { name: 'Liên hệ', path: '/#lien-he', isScroll: true },
];
