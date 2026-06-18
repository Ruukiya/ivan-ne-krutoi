import type { Post as PrismaPost, User, Comment, Like } from '@prisma/client';

export type Post = {
  id: string;
  title: string;
  content: string;
  image: string;
  likesCount: number;
  shares: number;
  commentsCount: number;
  createdAt: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  likes?: { authorId: string }[];
  comments?: {
    id: string;
    content: string;
    createdAt: string;
    author: { id: string; name: string; avatar: string };
  }[];
};

type PostWithRelations = PrismaPost & {
  author: User;
  likes?: Like[];
  comments?: (Comment & { author: User })[];
};

export function formatPost(post: PostWithRelations): Post {
  return {
    id: post.id,
    title: post.title,
    content: post.content,
    image: post.image ?? '',
    likesCount: post.likesCount,
    shares: post.shares,
    commentsCount: post.commentsCount,
    createdAt: post.createdAt.toISOString(),
    author: {
      id: post.author.id,
      name: post.author.name,
      avatar: post.author.avatar ?? '',
    },
    likes: post.likes?.map((like) => ({ authorId: like.authorId })),
    comments: post.comments?.map((comment) => ({
      id: comment.id,
      content: comment.text,
      createdAt: comment.createdAt.toISOString(),
      author: {
        id: comment.author.id,
        name: comment.author.name,
        avatar: comment.author.avatar ?? '',
      },
    })),
  };
}

export const postInclude = {
  author: true,
  likes: true,
  comments: {
    include: { author: true },
    orderBy: { createdAt: 'desc' as const },
  },
};
