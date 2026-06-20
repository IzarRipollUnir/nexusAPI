import { notFound } from 'next/navigation';
import { publications } from '@/lib/publications';
import { LibraryCategoriesClient } from './LibraryCategoriesClient';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

export default async function LibraryCategoriesPage({ params }: Props) {
  const { id } = await params;
  const [categories, books] = await Promise.all([
    publications.getCategories(),
    publications.getByCategory(id),
  ]);

  const category = categories.find((c) => String(c.id) === id);
  if (!category) notFound();

  return <LibraryCategoriesClient categoryName={category.name} categoryId={id} initialBooks={books} />;
}
