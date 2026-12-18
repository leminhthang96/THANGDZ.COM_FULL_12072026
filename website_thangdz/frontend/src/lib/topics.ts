// frontend/src/lib/topics.ts
// Chủ đề "Hướng dẫn free cho cộng đồng" và loại tài liệu trong "Kho tài liệu".
// Cả hai đều là bài "Hướng dẫn" trong trang quản trị, phân loại theo ô "Danh mục" (category):
//   - Danh mục n8n / Vibe coding / Claude / OpenClaw / Hermes Agent / Muse -> Hướng dẫn free
//   - Danh mục Prompt / Workflow / Skill -> Kho tài liệu

export type Topic = {
  slug: string;
  name: string;
  desc: string;
  /** Các cách viết danh mục được chấp nhận (không phân biệt hoa thường, dấu, khoảng trắng). */
  aliases: string[];
};

export const guideTopics: Topic[] = [
  { slug: 'n8n', name: 'n8n', desc: 'Workflow tự động hóa, self-host và nối AI với các ứng dụng', aliases: ['n8n'] },
  { slug: 'vibe-coding', name: 'Vibe coding', desc: 'Làm sản phẩm thật bằng cách code cùng AI', aliases: ['vibe coding', 'vibecoding'] },
  { slug: 'claude', name: 'Claude', desc: 'Claude, Claude Code và cách dùng hiệu quả', aliases: ['claude', 'claude code'] },
  { slug: 'openclaw', name: 'OpenClaw', desc: 'Cài đặt và dùng OpenClaw làm trợ lý AI', aliases: ['openclaw', 'open claw'] },
  { slug: 'hermes-agent', name: 'Hermes Agent', desc: 'Dựng và vận hành AI agent với Hermes', aliases: ['hermes agent', 'hermes'] },
  { slug: 'muse', name: 'Muse', desc: 'Ghi chép và hướng dẫn sử dụng Muse', aliases: ['muse'] },
];

export const resourceTypes: Topic[] = [
  { slug: 'prompt', name: 'Prompt', desc: 'Prompt mẫu dùng ngay cho công việc hằng ngày', aliases: ['prompt', 'prompts'] },
  { slug: 'workflow', name: 'Workflow', desc: 'File workflow n8n / Make để import và chạy thử', aliases: ['workflow', 'workflows'] },
  { slug: 'skill', name: 'Skill', desc: 'Skill cho Claude và AI agent, kèm cách cài', aliases: ['skill', 'skills'] },
];

export const normalizeCategory = (value: string | null | undefined) =>
  (value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

export const matchesTopic = (category: string | null | undefined, topic: Topic) => {
  const c = normalizeCategory(category);
  return c !== '' && topic.aliases.some((a) => normalizeCategory(a) === c);
};

export const isResource = (category: string | null | undefined) => resourceTypes.some((t) => matchesTopic(category, t));

export const findTopic = (list: Topic[], slug: string | null | undefined) => list.find((t) => t.slug === slug) ?? null;
