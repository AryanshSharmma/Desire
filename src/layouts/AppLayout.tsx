import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/navigation/Sidebar';
import { MobileNav } from '@/components/navigation/MobileNav';
import { AchievementToast } from '@/components/achievements/AchievementToast';

export function AppLayout() {
  return (
    <div className="flex min-h-dvh bg-[var(--bg-void)]">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <header className="md:hidden flex items-center justify-between px-5 h-14 hairline-bottom sticky top-0 bg-[var(--bg-void)]/90 backdrop-blur-md z-[var(--z-nav)]">
          <p className="type-h3" style={{ letterSpacing: '0.02em' }}>DESIRE</p>
        </header>
        <main className="px-5 md:px-10 pt-6 md:pt-10 pb-24 md:pb-16 max-w-[1040px] mx-auto">
          <Outlet />
        </main>
      </div>
      <MobileNav />
      <AchievementToast />
    </div>
  );
}
