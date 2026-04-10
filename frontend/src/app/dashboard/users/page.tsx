import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { UserList, User } from './UserList';
import { Loader2, Users } from 'lucide-react';

async function getUsers(): Promise<User[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get('token');

  if (!token) {
    redirect('/login');
  }

  const api = await serverApi();

  try {
    const response = await api.get<User[]>('/users/');
    return response.data;
  } catch (error: any) {
    console.error('Error fetching users:', error);
    // If forbidden (not admin), redirect to dashboard
    if (error.response?.status === 403) {
      redirect('/dashboard');
    }
    // If unauthorized, redirect to login
    if (error.response?.status === 401) {
      redirect('/login');
    }
    throw error;
  }
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="space-y-8">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
           <span className="text-xs font-mono uppercase text-stone-400 block mb-2 tracking-widest">Admin / Management</span>
           <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter text-stone-900">
             User <span className="text-stone-400">Control</span>
           </h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-stone-100 rounded-full">
           <Users size={16} className="text-stone-500" />
           <span className="text-xs font-mono font-bold text-stone-700">{users.length} Usuários Cadastrados</span>
        </div>
      </div>

      <div className="grid gap-6">
        <Suspense fallback={<div className="flex justify-center p-12"><Loader2 className="animate-spin text-stone-400" /></div>}>
          <UserList initialUsers={users} />
        </Suspense>
      </div>
    </div>
  );
}
