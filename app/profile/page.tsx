'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../components/AuthContext';
import { createPost } from '@/lib/api-client';
const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export default function ProfilePage() {
  const router = useRouter();
  const { isLoggedIn, user, login, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    avatar: '',
  });
  const [postForm, setPostForm] = useState({
    title: '',
    content: '',
    image: '',
  });
  const [creatingPost, setCreatingPost] = useState(false);
  const [postSuccess, setPostSuccess] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token && !isLoggedIn) {
      router.push('/login');
      return;
    }

    async function fetchProfile() {
      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          logout();
          router.push('/login');
          return;
        }

        const data = await response.json();
        login(data.user);
        setFormData({
          name: data.user.name || '',
          email: data.user.email || '',
          avatar: data.user.avatar || '',
        });
      } catch {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    }

    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        avatar: user.avatar || '',
      });
      setLoading(false);
    } else if (token) {
      fetchProfile();
    }
  }, [isLoggedIn, user, login, logout, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSaving(true);

    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          avatar: formData.avatar || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to update profile');
        return;
      }

      login(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      setSuccess('Profile updated successfully');
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem('token');
    router.push('/');
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPostSuccess(null);
    setCreatingPost(true);

    try {
      const post = await createPost({
        title: postForm.title,
        content: postForm.content,
        image: postForm.image || undefined,
      });
      setPostSuccess(`Post "${post.title}" created successfully!`);
      setPostForm({ title: '', content: '', image: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create post');
    } finally {
      setCreatingPost(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#141414] text-white flex items-center justify-center pt-24">
        <p className="text-[#98989A]">Loading profile...</p>
      </div>
    );
  }

  const initial = formData.name?.[0]?.toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-32 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-[#1A1A1C] border border-[#262626] rounded-lg p-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#1F1F1F] border border-[#333] flex items-center justify-center shrink-0">
              {formData.avatar ? (
                <img
                  src={formData.avatar}
                  alt={formData.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl font-bold text-white">{initial}</span>
              )}
              <span className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1A1A1C]" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{formData.name || 'Profile'}</h1>
              <p className="text-[#98989A] mt-1">{formData.email}</p>
              {user?.role === 'admin' && (
                <span className="inline-block mt-2 px-3 py-1 text-xs font-semibold bg-[#FFD700] text-black rounded-full">
                  Administrator
                </span>
              )}
            </div>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-900/50 border border-red-700 rounded text-red-100">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-4 bg-green-900/50 border border-green-700 rounded text-green-100">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-[#262626] border border-[#404040] rounded text-white placeholder-[#98989A] focus:outline-none focus:border-[#FFD700]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                disabled
                className="w-full px-4 py-2 bg-[#1F1F1F] border border-[#333] rounded text-[#98989A] cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Avatar URL (optional)
              </label>
              <input
                type="url"
                name="avatar"
                value={formData.avatar}
                onChange={handleChange}
                placeholder="https://example.com/avatar.jpg"
                className="w-full px-4 py-2 bg-[#262626] border border-[#404040] rounded text-white placeholder-[#98989A] focus:outline-none focus:border-[#FFD700]"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 px-4 py-2 bg-[#FFD700] text-black font-semibold rounded hover:bg-[#d5b300] disabled:bg-gray-600 transition"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 border border-[#404040] text-[#98989A] rounded hover:text-white hover:border-[#666] transition"
              >
                Logout
              </button>
            </div>
          </form>

          <div className="mt-10 pt-8 border-t border-[#262626]">
            <h2 className="text-xl font-bold mb-4">Create Community Post</h2>

            {postSuccess && (
              <div className="mb-4 p-4 bg-green-900/50 border border-green-700 rounded text-green-100">
                {postSuccess}
              </div>
            )}

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={postForm.title}
                  onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                  required
                  className="w-full px-4 py-2 bg-[#262626] border border-[#404040] rounded text-white placeholder-[#98989A] focus:outline-none focus:border-[#FFD700]"
                  placeholder="Post title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Content</label>
                <textarea
                  value={postForm.content}
                  onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-4 py-2 bg-[#262626] border border-[#404040] rounded text-white placeholder-[#98989A] focus:outline-none focus:border-[#FFD700] resize-none"
                  placeholder="Write your post..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Image URL (optional)</label>
                <input
                  type="url"
                  value={postForm.image}
                  onChange={(e) => setPostForm({ ...postForm, image: e.target.value })}
                  className="w-full px-4 py-2 bg-[#262626] border border-[#404040] rounded text-white placeholder-[#98989A] focus:outline-none focus:border-[#FFD700]"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <button
                type="submit"
                disabled={creatingPost}
                className="w-full px-4 py-2 bg-[#FFD700] text-black font-semibold rounded hover:bg-[#d5b300] disabled:bg-gray-600 transition"
              >
                {creatingPost ? 'Publishing...' : 'Publish Post'}
              </button>
            </form>
          </div>

          <p className="text-center text-[#98989A] mt-6">
            <Link href="/" className="text-[#FFD700] hover:underline">
              Back to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
