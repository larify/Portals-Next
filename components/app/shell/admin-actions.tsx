'use client';

import { LanguageControl, ThemeControl } from '@/components/app/settings/system/preferences-controls';
import { Separator } from '@/components/ui/separator';
import { useSidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/shared/classnames';
import { UserMenu } from './user-menu';

export function AdminActions() {
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <div className={cn('ml-auto flex min-w-0 items-center gap-1', isMobile ? 'w-full' : 'max-md:hidden')}>
      <div className="flex items-center gap-1 max-md:[&>button]:size-11 max-md:[&>button>svg]:size-5!">
        <LanguageControl compact />
        <ThemeControl compact />
      </div>
      <Separator orientation="vertical" className="mx-1 data-vertical:h-4 data-vertical:self-center" />
      <UserMenu onNavigate={() => setOpenMobile(false)} />
    </div>
  );
}
