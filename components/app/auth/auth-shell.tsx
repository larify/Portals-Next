'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { LanguageControl, ThemeControl } from '@/components/app/settings/system/preferences-controls';
import { Logo } from '@/components/business/logo';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TooltipProvider } from '@/components/ui/tooltip';

export function AuthShell({ children }: { children: ReactNode }) {
  const t = useTranslations();
  const pathname = usePathname();
  const activeTab = pathname === '/sign-up' ? 'signUp' : 'signIn';

  return (
    <TooltipProvider>
      <div className="bg-background mx-auto flex min-h-svh w-full max-w-360 flex-col">
        <header className="relative z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-[clamp(1rem,4vw,4rem)] pt-[clamp(1rem,4svh,2.75rem)]">
          <Link
            href="/"
            className="flex max-w-full min-w-0 items-center gap-2 justify-self-start rounded-sm text-sm font-semibold tracking-tight uppercase outline-none focus-visible:ring-2 focus-visible:ring-current sm:text-xl"
          >
            <Logo />
            Portals
          </Link>
          <nav
            aria-label={t('home.navigation')}
            className="flex items-center gap-0.5 justify-self-end p-1 max-sm:gap-0"
          >
            <LanguageControl compact />
            <ThemeControl compact />
          </nav>
        </header>
        <main className="flex max-h-320 flex-1 items-center justify-center px-[clamp(1rem,4vw,4rem)] py-8">
          <div className="w-full max-w-sm">
            <div className="mb-8">
              <h1 id="auth-title" className="text-2xl font-semibold tracking-tight">
                {t(`auth.${activeTab}.title`)}
              </h1>
              <p className="text-muted-foreground mt-2 text-sm leading-6">{t(`auth.${activeTab}.description`)}</p>
            </div>
            <Tabs value={activeTab} className="w-full gap-8">
              <TabsList
                variant="line"
                className="grid w-full grid-cols-2 gap-0 border-b p-0"
                aria-label={t('auth.shared.navigation')}
              >
                <TabsTrigger
                  value="signIn"
                  className="w-full group-data-horizontal/tabs:after:bottom-[-1px]"
                  nativeButton={false}
                  render={<Link href="/sign-in" scroll={false} />}
                >
                  {t('auth.signIn.submit')}
                </TabsTrigger>
                <TabsTrigger
                  value="signUp"
                  className="w-full group-data-horizontal/tabs:after:bottom-[-1px]"
                  nativeButton={false}
                  render={<Link href="/sign-up" scroll={false} />}
                >
                  {t('auth.signUp.submit')}
                </TabsTrigger>
              </TabsList>
              <TabsContent value={activeTab} className="flex w-full items-center justify-center">
                {children}
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}
