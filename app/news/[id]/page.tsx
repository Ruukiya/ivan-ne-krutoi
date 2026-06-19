import { getNewsBySlug } from '@/lib/db';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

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
    <div className="min-h-screen bg-[#141414] text-white pt-28 pb-16">
      <article className="max-w-[960px] mx-auto px-4 sm:px-6">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-[#98989A] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to News</span>
        </Link>

        <div className="overflow-hidden rounded-[14px] border border-[#262626] bg-[#1A1A1A]">
          {news.image && (
            <img
              src={news.image}
              alt={news.title}
              className="w-full h-[280px] sm:h-[420px] object-cover"
            />
          )}

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#98989A] mb-5">
              <span className="text-[#FFD11A]">{news.category}</span>
              <span>{news.date}</span>
              <span>{news.readTime}</span>
            </div>

            <h1 className="text-[30px] sm:text-[42px] font-semibold leading-tight">
              {news.title}
            </h1>

            <p className="text-[#98989A] text-base sm:text-lg leading-relaxed mt-5">
              {news.desc}
            </p>

            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-[#262626]">
              <img
                src={news.author.avatar}
                alt={news.author.name}
                className="w-11 h-11 rounded-full object-cover border border-[#262626]"
              />
              <div>
                <p className="font-medium">{news.author.name}</p>
                <p className="text-[#7E7E81] text-sm">FutureTech News</p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
