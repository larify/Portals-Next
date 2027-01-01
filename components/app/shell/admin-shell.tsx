'use client';

import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area';
import { Home, Menu, PanelLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SidebarInset, SidebarProvider, useSidebar } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { UNAUTHORIZED_EVENT } from '@/lib/client/unauthorized';
import { AdminActions } from './admin-actions';
import { AppSidebar } from './app-sidebar';

function AdminHeader() {
  const t = useTranslations();
  const { toggleSidebar, isMobile, openMobile } = useSidebar();

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-2 md:h-12 md:pr-0 md:pl-4 lg:pl-6">
      <Button
        variant="ghost"
        size="icon-sm"
        className="max-md:size-11"
        aria-expanded={isMobile ? openMobile : undefined}
        onClick={toggleSidebar}
        aria-label={t('admin.toggleSidebar')}
      >
        <Menu className="size-6 md:hidden" />
        <PanelLeft className="max-md:hidden" />
      </Button>
      <span className="flex-1 text-center text-[17px] font-semibold md:hidden">{t('admin.title')}</span>
      <Button
        className="max-md:size-11"
        variant="ghost"
        size="icon-sm"
        nativeButton={false}
        render={<Link href="/" />}
        aria-label={t('admin.home')}
      >
        <Home className="size-[22px] md:size-4" />
      </Button>
      {!isMobile && <AdminActions />}
    </header>
  );
}

export function AdminShell({ children, defaultOpen }: { children: ReactNode; defaultOpen: boolean }) {
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    const redirectToSignIn = () => {
      window.location.replace('/sign-in');
      flushSync(() => setRedirecting(true));
    };

    window.addEventListener(UNAUTHORIZED_EVENT, redirectToSignIn, { once: true });

    return () => window.removeEventListener(UNAUTHORIZED_EVENT, redirectToSignIn);
  }, []);

  if (redirecting) {
    return <div className="bg-sidebar min-h-svh" />;
  }

  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={defaultOpen} className="h-dvh min-h-0 overflow-clip">
        <AppSidebar />
        <SidebarInset className="ml-0! min-h-0 min-w-0 overflow-clip">
          <AdminHeader />
          <ScrollArea className="min-h-0 flex-1 [&>[data-slot=scroll-area-viewport]]:overscroll-contain">
            <ScrollAreaPrimitive.Content className="p-4 md:p-6">{children}</ScrollAreaPrimitive.Content>
          </ScrollArea>
        </SidebarInset>
      </SidebarProvider>
      <Toaster />
    </TooltipProvider>
  );
}
