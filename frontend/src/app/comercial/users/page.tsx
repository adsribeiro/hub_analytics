import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { serverApi } from '@/lib/api-server';
import { UserList, User } from './UserList';
import { Loader2, Users } from 'lucide-react';

async function getUsers() {
  const api = await serverApi();

  try {
    const response = await api.get<User[]>('/users/');
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error('Error fetching users:', error);
    if (error.response?.status === 401 || error.response?.status === 403) {
      return { success: false, status: error.response.status };
    }
    return { success: false, status: error.response?.status || 500 };
  }
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function UsersPage({ searchParams }: PageProps) {
  await searchParams;
  const result = await getUsers();

  if (!result || !result.success || !result.data) {
    if (result?.status === 401) {
      redirect('/login');
    }
    if (result?.status === 403) {
      redirect('/comercial');
    }
    return <div>Erro ao carregar os usuários.</div>;
  }

  const users = result.data;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-2">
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
