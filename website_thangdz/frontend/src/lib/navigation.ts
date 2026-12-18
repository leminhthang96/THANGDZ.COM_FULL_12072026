// frontend/src/lib/navigation.ts
// Cấu hình menu dùng chung cho Navbar.
import { guideTopics, resourceTypes } from './topics';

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
      { name: 'Portfolio', path: '/portfolio', desc: 'Kinh nghiệm, kỹ năng và chứng chỉ' },
      { name: 'Dự án đã làm', path: '/portfolio#du-an', desc: 'Tool, chatbot và workflow thực tế' },
    ],
  },
  {
    name: 'Hướng dẫn free cho cộng đồng',
    path: '/huong-dan',
    children: [
      { name: 'Tất cả hướng dẫn', path: '/huong-dan', desc: 'Toàn bộ bài hướng dẫn miễn phí' },
      ...guideTopics.map((t) => ({ name: t.name, path: `/huong-dan?chu-de=${t.slug}`, desc: t.desc })),
    ],
  },
  {
    name: 'Kho tài liệu',
    path: '/kho-tai-lieu',
    children: [
      ...resourceTypes.map((t) => ({ name: t.name, path: `/kho-tai-lieu?loai=${t.slug}`, desc: t.desc })),
      { name: 'Tất cả tài liệu', path: '/kho-tai-lieu', desc: 'Prompt, workflow, skill miễn phí' },
    ],
  },
  { name: 'Tin tức', path: '/tin-tuc' },
];
