import axios from 'axios';
import { cookies } from 'next/headers';

const getBaseURL = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  
  // No servidor, usar 127.0.0.1 é o padrão mais seguro e rápido
  return 'http://127.0.0.1:3333';
};

/**
 * Server-side API caller that includes cookies automatically
 */
export async function serverApi() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  const instance = axios.create({
    baseURL: getBaseURL() + '/api/v1/',
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  return instance;
}
