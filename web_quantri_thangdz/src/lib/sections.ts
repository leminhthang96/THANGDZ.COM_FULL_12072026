// Hai khu nội dung dùng chung bảng "guides" trong database, phân biệt bằng danh mục:
// - Hướng dẫn miễn phí: n8n, Vibe coding, Claude, OpenClaw, Hermes Agent, Muse...
// - Kho tài liệu: Prompt, Workflow, Skill
// Khớp với website_thangdz/frontend/src/lib/topics.ts.

export type GuideKind = 'guides' | 'resources';

export interface SectionConfig {
  kind: GuideKind;
  label: string;          // tên mục trên menu
  itemName: string;       // tên một bài, dùng trong nút / thông báo
  base: string;           // đường dẫn trong admin
  description: string;
  categories: string[];
  publicPath: string;     // đường dẫn bài trên website
}

export const SECTIONS: Record<GuideKind, SectionConfig> = {
  guides: {
    kind: 'guides',
    label: 'Hướng dẫn miễn phí',
    itemName: 'hướng dẫn',
    base: '/guides',
    description: 'Bài hướng dẫn theo chủ đề, hiện ở menu "Hướng dẫn miễn phí" trên website',
    categories: ['n8n', 'Vibe coding', 'Claude', 'OpenClaw', 'Hermes Agent', 'Muse'],
    publicPath: '/huong-dan',
  },
  resources: {
    kind: 'resources',
    label: 'Kho tài liệu',
    itemName: 'tài liệu',
    base: '/resources',
    description: 'Prompt, workflow, skill dùng ngay, hiện ở menu "Kho tài liệu" trên website',
    categories: ['Prompt', 'Workflow', 'Skill'],
    publicPath: '/huong-dan',
  },
};

const RESOURCE_KEYS = new Set(SECTIONS.resources.categories.map((c) => normalizeCategory(c)));

export function normalizeCategory(value: string | null | undefined): string {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]/g, '');
}

export function kindOfCategory(category: string | null | undefined): GuideKind {
  return RESOURCE_KEYS.has(normalizeCategory(category)) ? 'resources' : 'guides';
}
