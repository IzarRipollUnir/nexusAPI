import { notFound } from 'next/navigation';
import { publications } from '@/lib/publications';
import { LibraryCategoriesClient } from '@/app/(protected)/library/[id]/LibraryCategoriesClient';

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const categories = await publications.getCategories();
    return categories.map((c) => ({ id: String(c.id) }));
  } catch {
    return [];
  }
}

type Props = { params: Promise<{ id: string; locale: string }> };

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
