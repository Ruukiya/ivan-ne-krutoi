export type BlogPost = {
  slug: string;
  title: string;
  heroImage: string;
  publishedDate: string;
  category: string;
  readingTime: string;
  authorName: string;
  introduction: string;
  sections: { heading: string; paragraphs: string[] }[];
  likes: string;
  views: string;
  shares: string;
  relatedTopics: string[];
};

export const defaultBlogSlug = 'quantum-computing';

export function getBlogHref(slug: string): string {
  return `/blogs/${slug}`;
}
