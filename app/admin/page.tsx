'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../components/AuthContext';
import { getAdminStats } from '@/lib/api-client';

type AdminData = Awaited<ReturnType<typeof getAdminStats>>;

export default function AdminPage() {
  const router = useRouter();
  const { isLoggedIn, user, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AdminData | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token && !isLoggedIn) {
      router.push('/login');
      return;
    }

    if (user && user.role !== 'admin') {
      router.push('/profile');
      return;
    }

    async function loadStats() {
      try {
        const stats = await getAdminStats();
        setData(stats);
      } catch {
        setError('Failed to load admin dashboard');
        logout();
        router.push('/login');
      } finally {
        setLoading(false);
      }
    }

    if (user?.role === 'admin' || token) {
      loadStats();
    }
  }, [isLoggedIn, user, logout, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#141414] text-white flex items-center justify-center pt-24">
        <p className="text-[#98989A]">Loading dashboard...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#141414] text-white flex items-center justify-center pt-24">
        <p className="text-red-400">{error || 'Access denied'}</p>
      </div>
    );
  }

  const statCards = [
    { label: 'Users', value: data.stats.users },
    { label: 'Posts', value: data.stats.posts },
    { label: 'Contact Messages', value: data.stats.contacts },
    { label: 'Newsletter Subscribers', value: data.stats.subscribers },
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-32 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-[#98989A] mt-1">Welcome, {user?.name}</p>
          </div>
          <Link
            href="/profile"
            className="px-4 py-2 border border-[#404040] text-[#98989A] rounded hover:text-white hover:border-[#666] transition"
          >
            Profile
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((card) => (
            <div
              key={card.label}
              className="bg-[#1A1A1C] border border-[#262626] rounded-lg p-6"
            >
              <p className="text-[#98989A] text-sm">{card.label}</p>
              <p className="text-3xl font-bold mt-2 text-[#FFD700]">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#1A1A1C] border border-[#262626] rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Contact Messages</h2>
            {data.recentContacts.length === 0 ? (
              <p className="text-[#98989A] text-sm">No messages yet.</p>
            ) : (
              <div className="space-y-4">
                {data.recentContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="border border-[#262626] rounded-lg p-4"
                  >
                    <p className="font-medium">
                      {contact.firstName} {contact.lastName}
                    </p>
                    <p className="text-[#98989A] text-sm">{contact.email}</p>
                    <p className="text-sm mt-2 line-clamp-2">{contact.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#1A1A1C] border border-[#262626] rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Subscribers</h2>
            {data.recentSubscribers.length === 0 ? (
              <p className="text-[#98989A] text-sm">No subscribers yet.</p>
            ) : (
              <div className="space-y-3">
                {data.recentSubscribers.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between border border-[#262626] rounded-lg px-4 py-3"
                  >
                    <span className="text-sm">{sub.email}</span>
                    <span className="text-[#98989A] text-xs">
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
