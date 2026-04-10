import axios from 'axios';
import { cookies } from 'next/headers';

const getBaseURL = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://localhost:3333';
};

/**
 * Server-side API caller that includes cookies automatically
 */
export async function serverApi() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    console.warn('SERVER_API: No token found in cookies!');
  }

  const instance = axios.create({
    baseURL: getBaseURL() + '/api/v1',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  return instance;
}
