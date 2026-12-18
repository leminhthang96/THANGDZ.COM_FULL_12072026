// frontend/src/app/huong-dan/page.tsx
import type { Metadata } from 'next';
import { Suspense } from 'react';
import GuideLibrary from '@/components/GuideLibrary';

export const metadata: Metadata = {
  title: 'Học miễn phí: hướng dẫn AI & automation | Lê Minh Thắng (ThangDz)',
  description: 'Hướng dẫn miễn phí về n8n, vibe coding, Claude, OpenClaw, Hermes Agent, Muse — viết từ kinh nghiệm thực tế của Lê Minh Thắng.',
};

export default function GuidesPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <GuideLibrary kind="guides" />
    </Suspense>
  );
}
