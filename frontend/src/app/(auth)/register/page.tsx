'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, RegisterInput } from '@/lib/validations/auth';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Loader2, ShieldCheck, Mail, Lock, User, UserPlus } from 'lucide-react';
import { ThemeToggle } from '@/components/dashboard/ThemeToggle';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

export default function RegisterPage() {
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true);
    setError(null);
    try {
      // Remover confirmPassword antes de enviar para o backend
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword, ...registerData } = data;
      const response = await api.post('/auth/register', registerData);
      login(response.data.access_token, response.data.user);
    } catch (err) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const axiosError = err as any;
      setError(axiosError.response?.data?.detail || 'Erro ao realizar cadastro. Verifique os dados informados.');
    } finally {
      setIsLoading(false);
    }
  };

  const logoSrc = resolvedTheme === 'dark' ? '/logo_white.svg' : '/logo_black.svg';

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* BACKGROUND DECORATIONS (GLOWING ORBS) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* LIGHT MESH GRID */}
        <div className="absolute inset-0 bg-grid opacity-[0.05] dark:opacity-[0.02]" />
        <div className="noise" />
        
        {/* AMBIENT GLOWS */}
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -left-[10%] w-[35%] h-[35%] bg-blue-500/5 rounded-full blur-[100px] animate-pulse" />
      </div>

      <div className="absolute top-8 right-8 z-20">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
        {/* BRANDING LOGO */}
        <div className="flex flex-col items-center mb-8 gap-3 relative group">
          {/* HALO GLOW EFFECT */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 rounded-full blur-[60px] opacity-50 group-hover:bg-primary/20 transition-all duration-1000 animate-pulse" />
          
          <div className="w-auto h-20 flex items-center justify-center transition-all duration-700 hover:scale-110 relative z-10">
            {mounted ? (
              <Image 
                src={logoSrc} 
                alt="Company Logo" 
                width={280} 
                height={80} 
                className="h-16 w-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_8px_32px_rgba(255,255,255,0.1)]" 
                priority
              />
            ) : (
              <div className="h-14 w-56 bg-muted animate-pulse rounded" />
            )}
          </div>
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.3em] leading-none mt-2 relative z-10 opacity-60">Enterprise Registration Portal</p>
        </div>

        {/* GLASS CARD */}
        <Card className={cn(
          "border-white/20 dark:border-white/10 shadow-2xl overflow-hidden",
          "bg-white/40 dark:bg-stone-950/40 backdrop-blur-xl backdrop-saturate-150"
        )}>
          <CardHeader className="space-y-1 pb-6 text-center border-b border-white/10 dark:border-white/5 bg-white/10 dark:bg-black/10">
            <CardTitle className="text-2xl font-display font-bold tracking-tight uppercase">Criar Conta</CardTitle>
            <CardDescription className="text-xs font-mono uppercase tracking-widest opacity-70">
              Solicite seu acesso ao ecossistema
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6 max-h-[60vh] overflow-y-auto custom-scrollbar px-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 ml-1">
                  <User size={12} className="text-muted-foreground" />
                  <label htmlFor="name" className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                    Nome Completo
                  </label>
                </div>
                <Input
                  id="name"
                  placeholder="Seu nome"
                  className="bg-background/50 border-white/20 dark:border-white/10 focus:bg-background/80 transition-all h-10 text-sm font-mono"
                  {...register('name')}
                />
                {errors.name && (
                  <p className="text-[10px] font-mono text-red-500 uppercase tracking-tighter ml-1">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 ml-1">
                  <Mail size={12} className="text-muted-foreground" />
                  <label htmlFor="email" className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                    E-mail Corporativo
                  </label>
                </div>
                <Input
                  id="email"
                  type="email"
                  placeholder="nome@empresa.com"
                  className="bg-background/50 border-white/20 dark:border-white/10 focus:bg-background/80 transition-all h-10 text-sm font-mono"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-[10px] font-mono text-red-500 uppercase tracking-tighter ml-1">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 ml-1">
                  <Lock size={12} className="text-muted-foreground" />
                  <label htmlFor="password" className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                    Definir Senha
                  </label>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="bg-background/50 border-white/20 dark:border-white/10 focus:bg-background/80 transition-all h-10 text-sm font-mono"
                  {...register('password')}
                />
                {errors.password && (
                  <p className="text-[10px] font-mono text-red-500 uppercase tracking-tighter ml-1">{errors.password.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 ml-1">
                  <ShieldCheck size={12} className="text-muted-foreground" />
                  <label htmlFor="confirmPassword" className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-bold">
                    Confirmar Senha
                  </label>
                </div>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  className="bg-background/50 border-white/20 dark:border-white/10 focus:bg-background/80 transition-all h-10 text-sm font-mono"
                  {...register('confirmPassword')}
                />
                {errors.confirmPassword && (
                  <p className="text-[10px] font-mono text-red-500 uppercase tracking-tighter ml-1">{errors.confirmPassword.message}</p>
                )}
              </div>

              {error && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-[11px] font-mono text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full h-11 font-mono uppercase tracking-[0.2em] text-[11px] font-bold shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98] mt-2" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <UserPlus className="mr-2 h-4 w-4" />
                )}
                Cadastrar Usuário
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col items-center gap-4 pb-8 pt-4 border-t border-white/10 dark:border-white/5 bg-white/5 dark:bg-black/5">
            <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
              Já possui credenciais?{' '}
              <Link href="/login" className="text-foreground font-bold hover:underline decoration-primary underline-offset-4 transition-all">
                Fazer Login
              </Link>
            </div>
          </CardFooter>
        </Card>

        {/* FOOTER CAPTION */}
        <p className="text-center mt-6 text-[9px] font-mono text-muted-foreground/60 uppercase tracking-[0.3em]">
          &copy; 2026 HUB ANALYTICS &bull; INTEGRATED MANAGEMENT SYSTEM
        </p>
      </div>
    </div>
  );
}
