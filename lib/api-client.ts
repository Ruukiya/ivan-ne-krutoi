const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

function getAuthHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

export async function subscribeNewsletter(
  email: string
): Promise<{ success: boolean; alreadySubscribed?: boolean }> {
  const response = await fetch(`${API_URL}/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  return handleResponse(response);
}

export async function submitContact(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
}): Promise<{ success: boolean }> {
  const response = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function likePost(
  postId: string,
  _token?: string
): Promise<{ liked: boolean }> {
  const response = await fetch(`${API_URL}/posts/${postId}/like`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  return handleResponse(response);
}

export async function sharePost(postId: string): Promise<void> {
  const response = await fetch(`${API_URL}/posts/${postId}/share`, {
    method: 'POST',
  });
  await handleResponse(response);
}

export async function commentPost(
  postId: string,
  _token: string,
  content: string
): Promise<{
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; name: string; avatar: string };
}> {
  const response = await fetch(`${API_URL}/posts/${postId}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ content }),
  });
  const data = await handleResponse<{ comment: {
    id: string;
    content: string;
    createdAt: string;
    author: { id: string; name: string; avatar: string };
  } }>(response);
  return data.comment;
}

export async function createPost(data: {
  title: string;
  content: string;
  image?: string;
}): Promise<{ id: string; title: string }> {
  const response = await fetch(`${API_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(data),
  });
  const result = await handleResponse<{ post: { id: string; title: string } }>(response);
  return result.post;
}

export async function getAdminStats(): Promise<{
  stats: { users: number; posts: number; contacts: number; subscribers: number };
  recentContacts: Array<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    message: string;
    createdAt: string;
  }>;
  recentSubscribers: Array<{ id: string; email: string; createdAt: string }>;
}> {
  const response = await fetch(`${API_URL}/admin/stats`, {
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}
