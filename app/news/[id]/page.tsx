import { getNewsBySlug } from '@/lib/db';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function NewsPage({ params }: PageProps) {
  const { id } = await params;

  if (!id) {
    return <div className="text-white p-10">ID not found in URL</div>;
  }

  const news = await getNewsBySlug(id);

  if (!news) {
    return <div className="text-white p-10">News article not found</div>;
  }

  return (
    <div className="text-white p-10">
      <h1>{news.title}</h1>
      <p>{news.desc}</p>
    </div>
  );
}