import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 12);
  const demoPassword = await bcrypt.hash('demo123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@futuretech.ai' },
    update: {},
    create: {
      email: 'admin@futuretech.ai',
      name: 'Admin User',
      password: adminPassword,
      role: 'admin',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80',
    },
  });

  const demo = await prisma.user.upsert({
    where: { email: 'demo@futuretech.ai' },
    update: {},
    create: {
      email: 'demo@futuretech.ai',
      name: 'Sarah Thompson',
      password: demoPassword,
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80',
    },
  });

  const alex = await prisma.user.upsert({
    where: { email: 'alex@futuretech.ai' },
    update: {},
    create: {
      email: 'alex@futuretech.ai',
      name: 'Alex Chen',
      password: demoPassword,
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80',
    },
  });

  const postCount = await prisma.post.count();
  if (postCount === 0) {
    await prisma.post.createMany({
      data: [
        {
          title: 'The Future of Artificial Intelligence',
          content:
            'Exploring how AI is reshaping industries and daily life. From healthcare diagnostics to autonomous vehicles, artificial intelligence is no longer a distant dream but an integral part of our present.\n\nMachine learning models are becoming more sophisticated, capable of understanding natural language, generating creative content, and making complex decisions. As we stand on the brink of AGI, the ethical implications and societal impact demand our careful attention.',
          image:
            'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
          authorId: demo.id,
          likesCount: 42,
          shares: 12,
          commentsCount: 0,
        },
        {
          title: 'Quantum Computing Breakthrough',
          content:
            'Scientists achieve new milestone in quantum error correction. This breakthrough brings us closer to practical quantum computers that could revolutionize cryptography, drug discovery, and climate modeling.\n\nQuantum supremacy experiments have demonstrated that quantum processors can solve certain problems exponentially faster than classical computers. The race is on to build stable, scalable quantum systems.',
          image:
            'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
          authorId: alex.id,
          likesCount: 28,
          shares: 8,
          commentsCount: 0,
        },
      ],
    });
  }

  const faqCount = await prisma.faq.count();
  if (faqCount === 0) {
    await prisma.faq.createMany({
      data: [
        {
          question: 'How can I subscribe to the newsletter?',
          answer:
            'Click the Subscribe button in the top bar or footer. Enter your email and you will receive our latest blogs, news, and resources.',
          order: 1,
        },
        {
          question: 'Is the content free?',
          answer:
            'Yes, most of our content is free to access. Premium plans offer additional resources and community features.',
          order: 2,
        },
        {
          question: 'How do I create a community post?',
          answer:
            'Register for an account, go to your profile, and use the Create Post form to share your thoughts with the community.',
          order: 3,
        },
        {
          question: 'How can I contact support?',
          answer:
            'Use the contact form on this page or email us at support@futuretech.ai. We typically respond within 24 hours.',
          order: 4,
        },
      ],
    });
  }

  console.log('Seed completed.');
  console.log('Admin: admin@futuretech.ai / admin123');
  console.log('Demo:  demo@futuretech.ai / demo123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
