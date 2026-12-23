'use client';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar';
import Link from 'next/link';

export function OrgSwitcher() {
  const { state, isMobile } = useSidebar();
  const isExpanded = state === 'expanded' || isMobile;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        {isExpanded ? (
          <div className='flex w-full items-center gap-2 px-1 py-1'>
            <a href='https://videobourse.fr/' title='Retour sur VideoBourse.fr' className='shrink-0 rounded-md p-1 transition-opacity hover:opacity-80'>
              <img src='/comparatif/logos/videobourse.svg' alt='VideoBourse' className='h-9 w-9 object-contain' />
            </a>
            <Link href='/dashboard/courtiers' className='flex min-w-0 flex-col leading-tight'>
              <span className='text-base font-bold tracking-tight'>VideoBourse</span>
              <span className='flex items-center gap-1.5 text-xs text-muted-foreground'>
                Comparatif
                <span className='rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'>
                  Bêta
                </span>
              </span>
            </Link>
          </div>
        ) : (
          <SidebarMenuButton size='lg' asChild className='h-auto py-2 flex items-center justify-center'>
            <Link href='/dashboard/overview'>
              <img src='/comparatif/logos/videobourse.svg' alt='Comparatif VideoBourse'
                className='h-7 w-7 object-contain'
              />
            </Link>
          </SidebarMenuButton>
        )}
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
