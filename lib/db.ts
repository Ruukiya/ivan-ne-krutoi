import { prisma } from '@/app/lib/prisma';
import { formatPost, postInclude, type Post } from '@/app/lib/posts';

export type { Post };

const newsItems = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=900&h=600&q=80',
    category: 'Climate Change',
    title: 'Global Climate Summit Addresses Urgent Need for Action',
    desc: 'World leaders gathered to discuss ambitious climate targets and renewable energy investments.',
    author: {
      name: 'Sarah Thompson',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80',
    },
    date: 'June 10, 2026',
    readTime: '5 min read',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&w=900&h=600&q=80',
    category: 'Technology',
    title: 'New AI Model Sets Benchmark Records',
    desc: 'A new generation of AI systems is improving reasoning, coding, and multimodal understanding across public benchmarks.',
    author: {
      name: 'Maya Chen',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80',
    },
    date: 'June 12, 2026',
    readTime: '6 min read',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&h=600&q=80',
    category: 'Science',
    title: 'Space Exploration Reaches New Frontier',
    desc: 'Private and public missions are expanding deep-space research with better autonomous navigation and robotic systems.',
    author: {
      name: 'Daniel Brooks',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80',
    },
    date: 'June 8, 2026',
    readTime: '4 min read',
  },
];

const headlineItems = [
  {
    id: 1,
    title: 'AI Chips Push Data Centers Into a New Era',
    desc: 'Hardware makers are racing to build faster, more efficient processors for large-scale AI systems.',
    date: 'June 12, 2026',
    author: newsItems[1].author,
  },
  {
    id: 2,
    title: 'Robotics Startups Bring Automation to Smaller Teams',
    desc: 'New modular robots are making advanced automation more accessible for labs, studios, and local manufacturers.',
    date: 'June 8, 2026',
    author: newsItems[2].author,
  },
  {
    id: 3,
    title: 'Quantum Research Moves Closer to Practical Tools',
    desc: 'Researchers are improving stability and error correction as quantum systems become more useful outside the lab.',
    date: 'June 3, 2026',
    author: {
      name: 'Elena Ross',
      avatar:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&h=80&q=80',
    },
  },
];

const blogItems = [
  {
    id: 1,
    slug: 'quantum-computing',
    category: 'Artificial Intelligence',
    title: 'A Deep Dive into Neural Networks',
    desc: 'Explore how artificial neural networks learn, adapt, and process complex information.',
    date: 'June 1, 2026',
    image:
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80',
    author: {
      name: 'Alex Chen',
      role: 'AI Specialist',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80',
    },
    metrics: { likes: '120', views: '3.2K' },
    tags: ['AI', 'Deep Learning'],
  },
];

export async function getAllPosts(): Promise<Post[]> {
  const posts = await prisma.post.findMany({
    include: postInclude,
    orderBy: { createdAt: 'desc' },
  });
  return posts.map(formatPost);
}

export async function getPostById(id: string): Promise<Post | null> {
  const post = await prisma.post.findUnique({
    where: { id },
    include: postInclude,
  });
  return post ? formatPost(post) : null;
}

export async function getFeaturedNews() {
  return [newsItems[0]];
}

export async function getNewsTeasers() {
  return newsItems.slice(1).map(({ id, image, title, category }) => ({
    id,
    image,
    title,
    category,
  }));
}

export async function getHeadlines() {
  return headlineItems;
}

export async function getVideos() {
  return [];
}

export async function getNewsBySlug(slug: string) {
  const id = Number(slug);
  return newsItems.find((item) => item.id === id) ?? null;
}

export async function getPodcastShows() {
  return [
    {
      id: 1,
      title: 'AI Revolution',
      subtitle: 'Weekly deep dives into AI',
      rating: 4.9,
      episodes: '120',
      followers: '50K',
      icon: 'AI',
    },
  ];
}

export async function getFeaturedPodcasts() {
  return [
    {
      id: 1,
      showName: 'AI Revolution',
      title: 'The Future of AGI',
      desc: 'Exploring artificial general intelligence.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80',
      tags: [
        { label: 'Duration', value: '45 min' },
        { label: 'Category', value: 'AI' },
      ],
    },
  ];
}

export async function getLatestPodcastEpisodes() {
  return [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80',
      category: 'AI Revolution',
      showName: 'AI Revolution',
      title: 'Neural Networks Explained',
      duration: '32 Min',
      date: '2026',
    },
  ];
}

export async function getSiteStats(_page?: string) {
  const [posts, users, subscribers] = await Promise.all([
    prisma.post.count(),
    prisma.user.count(),
    prisma.newsletterSubscription.count(),
  ]);

  return [
    { value: `${posts * 50 + 200}+`, label: 'Resources' },
    { value: `${users * 100 + subscribers}+`, label: 'Readers' },
    { value: '50+', label: 'Experts' },
  ];
}

export async function getResources() {
  return {
    highlights: [
      {
        id: 1,
        title: 'Quantum Computing Report',
        subtitle: '2026 Edition',
        desc: 'Comprehensive analysis of quantum computing trends.',
      },
    ],
    resources: [
      {
        id: 1,
        tab: 'Reports',
        title: 'AI Ethics Whitepaper',
        subtitle: 'Responsible AI Development',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80',
        meta: [
          { label: 'Pages', value: '48' },
          { label: 'Format', value: 'PDF' },
        ],
      },
    ],
  };
}

export async function getFaqs() {
  const faqs = await prisma.faq.findMany({
    orderBy: { order: 'asc' },
  });

  return faqs.map((faq) => ({
    q: faq.question,
    a: faq.answer,
  }));
}

export async function getBlogById(slug: string) {
  return {
    slug,
    title: 'The Rise of Quantum Computing',
    heroImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
    publishedDate: 'June 1, 2026',
    category: 'Technology',
    readingTime: '8 min read',
    authorName: 'Alex Chen',
    introduction:
      'Quantum computing is transforming how we solve complex problems that are intractable for classical computers. From drug discovery to cryptography, the implications are profound.',
    sections: [
      {
        heading: 'What is Quantum Computing?',
        paragraphs: [
          'Unlike classical bits that exist as 0 or 1, quantum bits (qubits) can exist in superposition, representing multiple states simultaneously.',
          'This property enables quantum computers to explore many solutions in parallel, offering exponential speedups for specific problem classes.',
        ],
      },
      {
        heading: 'Current State of the Field',
        paragraphs: [
          'Major tech companies and research institutions are racing to achieve quantum advantage, the point where quantum computers outperform classical ones on practical tasks.',
          'Recent breakthroughs in error correction bring us closer to fault-tolerant quantum computing.',
        ],
      },
    ],
    likes: '120',
    views: '3.2K',
    shares: '45',
    relatedTopics: ['Quantum Algorithms', 'Cryptography', 'Superconducting Qubits', 'Error Correction'],
  };
}

export async function getSimilarNews() {
  return [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&w=400&q=80',
      title: 'AI Breakthrough in Medical Diagnosis',
      category: 'Health',
      likes: '89',
      views: '1.5K',
    },
  ];
}

export async function getStats() {
  return getSiteStats();
}

export async function getBlogs() {
  return blogItems;
}

export async function getTestimonials() {
  return [
    {
      id: 1,
      name: 'Jane Doe',
      role: 'CTO, TechCorp',
      text: 'FutureTech provides the best insights on emerging technology.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&h=80&q=80',
      rating: 5,
    },
  ];
}
