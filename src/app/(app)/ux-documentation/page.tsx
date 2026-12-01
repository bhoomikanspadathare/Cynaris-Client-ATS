import type { Metadata } from 'next';
import { UxDocumentationView } from '@/components/ux-docs/ux-documentation-view';

export const metadata: Metadata = {
  title: 'UX Research & Design Documentation — Source',
};

export default function UxDocumentationPage() {
  return <UxDocumentationView />;
}
