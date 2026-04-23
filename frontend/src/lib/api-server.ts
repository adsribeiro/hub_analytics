import axios from 'axios';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const getBaseURL = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  return 'http://127.0.0.1:3333';
};

/**
 * Server-side API caller that includes cookies automatically
 */
export async function serverApi() {
  let token: string | undefined;
  
  try {
    const cookieStore = await cookies();
    token = cookieStore.get('token')?.value;
  } catch (e) {
    // Silently handle cases where cookies() is not available
  }

  const instance = axios.create({
    baseURL: getBaseURL() + '/api/v1/',
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  // Global 401 handler for Server Components
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      // In Server Components, we don't use redirect() inside axios interceptors
      // because redirect() throws an error that axios would catch and log as a 'panic'.
      // Instead, we let the error propagate and handle it in the Page component.
      return Promise.reject(error);
    }
  );

  return instance;
}
