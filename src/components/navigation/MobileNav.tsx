import { NavLink } from 'react-router-dom';
import { LayoutGrid, History, BarChart3, Trophy, Settings } from 'lucide-react';
import clsx from 'clsx';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: LayoutGrid, end: true },
  { to: '/history', label: 'History', icon: History },
  { to: '/statistics', label: 'Stats', icon: BarChart3 },
  { to: '/achievements', label: 'Badges', icon: Trophy },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-[var(--z-nav)] bg-[var(--bg-surface)]/90 backdrop-blur-md hairline-top pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center gap-1 type-eyebrow tracking-normal normal-case text-[0.625rem]',
                isActive ? 'text-[var(--accent-brass)]' : 'text-[var(--text-tertiary)]',
              )
            }
          >
            <Icon size={19} strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
