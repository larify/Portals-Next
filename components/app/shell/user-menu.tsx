'use client';

import { LoaderCircle, LogOut, UserRound } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { authClient } from '@/lib/auth-client';

type UserMenuProps = {
  compact?: boolean;
  onNavigate?: () => void;
  initialImage?: string | null;
};

export function UserMenu({ compact = false, onNavigate, initialImage }: UserMenuProps = {}) {
  const t = useTranslations();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [signingOut, setSigningOut] = useState(false);
  const username = session?.user.name || session?.user.email || t('admin.userMenu.user');
  const image = session ? session.user.image : initialImage;

  async function signOut() {
    if (signingOut) {
      return;
    }

    setSigningOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error(t('admin.userMenu.logoutError'));

        return;
      }

      router.replace('/sign-in');
      router.refresh();
    } catch {
      toast.error(t('admin.userMenu.logoutError'));
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size={compact ? 'icon-sm' : 'sm'}
            className={
              compact
                ? 'border-0 bg-transparent text-current hover:bg-transparent hover:text-current hover:opacity-80 aria-expanded:bg-transparent aria-expanded:text-current dark:hover:bg-transparent'
                : 'min-w-0 gap-2 max-md:ml-auto max-md:h-11 max-md:text-base'
            }
            disabled={isPending || signingOut}
            aria-label={compact ? t('admin.sidebar.account') : undefined}
          />
        }
      >
        {compact ? (
          signingOut ? (
            <LoaderCircle className="animate-spin" />
          ) : image ? (
            <Avatar className="size-7 border border-current/30 bg-transparent">
              <AvatarImage src={image} alt="" />
              <AvatarFallback className="bg-transparent">
                <UserRound aria-hidden="true" className="size-4" />
              </AvatarFallback>
            </Avatar>
          ) : (
            <UserRound aria-hidden="true" />
          )
        ) : (
          <>
            <Avatar size="sm">
              <AvatarImage src={session?.user.image ?? undefined} alt="" />
              <AvatarFallback>{session ? Array.from(username)[0]?.toUpperCase() : <UserRound />}</AvatarFallback>
            </Avatar>
            <span className="max-w-24 truncate sm:max-w-40" title={username}>
              {username}
            </span>
            {signingOut && <LoaderCircle className="animate-spin" />}
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end" className="w-max min-w-0">
        <DropdownMenuItem render={<Link href="/settings/account" onNavigate={onNavigate} />}>
          <UserRound />
          {t('admin.sidebar.account')}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" disabled={!session || signingOut} onClick={() => void signOut()}>
          <LogOut />
          {t('admin.userMenu.logout')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
