'use client';

import { useParams } from 'next/navigation';
import GuideForm from '@/components/content/GuideForm';

export default function EditResourcePage() {
  const params = useParams();
  return <GuideForm kind="resources" id={Number(params.id)} />;
}
