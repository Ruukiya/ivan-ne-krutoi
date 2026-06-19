import NewsHero from '../components/NewsHero';
import HeadlinesSection from '../components/HeadlinesSection';
import CTASection from '../components/CTASection';
import PostsSection from '../components/PostsSection';
import {
  getFeaturedNews,
  getNewsTeasers,
  getHeadlines,
  getAllPosts,
} from '@/lib/db';

export default async function NewsPage() {
  const [featured, teasers, headlines, posts] = await Promise.all([
    getFeaturedNews(),
    getNewsTeasers(),
    getHeadlines(),
    getAllPosts(),
  ]);

  return (
    <div className="bg-[#141414]">
      <NewsHero
        featured={featured?.[0] ?? null}
        smallArticles={teasers ?? []}
      />
      
      <HeadlinesSection headlines={headlines ?? []} />
      <PostsSection initialPosts={posts} />

      {/* можешь добавить остальные секции */}
      <CTASection />
    </div>
  );
}
