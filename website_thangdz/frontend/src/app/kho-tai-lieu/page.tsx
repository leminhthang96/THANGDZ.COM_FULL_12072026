// frontend/src/app/kho-tai-lieu/page.tsx
import type { Metadata } from 'next';
import { Suspense } from 'react';
import GuideLibrary from '@/components/GuideLibrary';

export const metadata: Metadata = {
  title: 'Kho tài liệu: Prompt, Workflow, Skill | Lê Minh Thắng (ThangDz)',
  description: 'Prompt, workflow n8n và skill cho Claude / AI agent miễn phí, do Lê Minh Thắng tổng hợp từ công việc thực tế.',
};

export default function ResourcesPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <GuideLibrary kind="resources" />
    </Suspense>
  );
}
