'use client';

import { useParams } from 'next/navigation';
import GuideForm from '@/components/content/GuideForm';

export default function EditGuidePage() {
  const params = useParams();
  return <GuideForm kind="guides" id={Number(params.id)} />;
}
