'use client';

import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Shield, UserX, UserCheck, ShieldAlert, Trash2 } from 'lucide-react';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export interface User {
  id: number;
  email: string;
  name: string | null;
  is_active: boolean;
  is_superuser: boolean;
}

interface UserListProps {
  initialUsers: User[];
}

export const UserList = ({ initialUsers }: UserListProps) => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const router = useRouter();

  const handleToggleStatus = async (user: User) => {
    try {
      const response = await api.patch(`/users/${user.id}`, {
        is_active: !user.is_active,
      });
      setUsers(users.map((u) => (u.id === user.id ? response.data : u)));
      toast.success(`Usuário ${user.email} ${!user.is_active ? 'ativado' : 'desativado'} com sucesso.`);
    } catch (error) {
      toast.error('Erro ao atualizar status do usuário.');
    }
  };

  const handleToggleAdmin = async (user: User) => {
    try {
      const response = await api.patch(`/users/${user.id}`, {
        is_superuser: !user.is_superuser,
      });
      setUsers(users.map((u) => (u.id === user.id ? response.data : u)));
      toast.success(`Privilégios de ${user.email} atualizados.`);
    } catch (error) {
      toast.error('Erro ao atualizar privilégios do usuário.');
    }
  };

  const handleDelete = async (user: User) => {
    if (!confirm(`Tem certeza que deseja excluir o usuário ${user.email}?`)) return;

    try {
      await api.delete(`/users/${user.id}`);
      setUsers(users.filter((u) => u.id !== user.id));
      toast.success('Usuário excluído com sucesso.');
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Erro ao excluir usuário.';
      toast.error(message);
    }
  };

  return (
    <div className="rounded-lg border border-stone-200 bg-white/50 backdrop-blur-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-stone-200">
            <TableHead className="font-mono text-[10px] uppercase tracking-widest py-4">Usuário</TableHead>
            <TableHead className="font-mono text-[10px] uppercase tracking-widest py-4">Cargo</TableHead>
            <TableHead className="font-mono text-[10px] uppercase tracking-widest py-4">Status</TableHead>
            <TableHead className="font-mono text-[10px] uppercase tracking-widest py-4 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id} className="border-stone-100 hover:bg-stone-50/50 transition-colors">
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium text-stone-900">{user.name || 'Sem Nome'}</span>
                  <span className="text-xs text-stone-500 font-mono">{user.email}</span>
                </div>
              </TableCell>
              <TableCell>
                {user.is_superuser ? (
                  <Badge className="bg-stone-900 text-white hover:bg-stone-800 border-none font-mono text-[9px] uppercase tracking-tighter px-2">
                    Administrador
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-stone-500 border-stone-200 font-mono text-[9px] uppercase tracking-tighter px-2">
                    Usuário
                  </Badge>
                )}
              </TableCell>
              <TableCell>
                {user.is_active ? (
                  <div className="flex items-center gap-1.5 text-green-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    <span className="text-xs font-mono uppercase tracking-widest">Ativo</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-stone-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    <span className="text-xs font-mono uppercase tracking-widest">Inativo</span>
                  </div>
                )}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger className="h-8 w-8 inline-flex items-center justify-center rounded-md text-stone-500 hover:bg-stone-100 transition-colors focus:outline-none cursor-pointer">
                    <span className="sr-only">Abrir menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 p-2 border-stone-200 shadow-xl rounded-xl">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="font-mono text-[10px] uppercase tracking-widest text-stone-400 px-2 py-1.5">
                        Gerenciar
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator className="bg-stone-100 mx-1" />
                      
                      <DropdownMenuItem 
                        onClick={() => handleToggleStatus(user)}
                        className="rounded-lg focus:bg-stone-50 cursor-pointer py-2"
                      >
                        {user.is_active ? (
                          <>
                            <UserX className="mr-2 h-4 w-4 text-stone-500" />
                            <span className="text-sm">Desativar</span>
                          </>
                        ) : (
                          <>
                            <UserCheck className="mr-2 h-4 w-4 text-green-600" />
                            <span className="text-sm">Ativar</span>
                          </>
                        )}
                      </DropdownMenuItem>

                      <DropdownMenuItem 
                        onClick={() => handleToggleAdmin(user)}
                        className="rounded-lg focus:bg-stone-50 cursor-pointer py-2"
                      >
                        {user.is_superuser ? (
                          <>
                            <ShieldAlert className="mr-2 h-4 w-4 text-stone-500" />
                            <span className="text-sm">Remover Admin</span>
                          </>
                        ) : (
                          <>
                            <Shield className="mr-2 h-4 w-4 text-stone-900" />
                            <span className="text-sm">Tornar Admin</span>
                          </>
                        )}
                      </DropdownMenuItem>

                      <DropdownMenuSeparator className="bg-stone-100 mx-1" />
                      
                      <DropdownMenuItem 
                        onClick={() => handleDelete(user)}
                        className="rounded-lg focus:bg-red-50 text-red-600 focus:text-red-700 cursor-pointer py-2"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span className="text-sm">Excluir</span>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
