import { NavLink } from 'react-router-dom';
import { LayoutGrid, History, BarChart3, Trophy, Settings } from 'lucide-react';
import clsx from 'clsx';
import { useAppStore } from '@/stores/useAppStore';
import { formatMinutes } from '@/utils/format';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: LayoutGrid, end: true },
  { to: '/history', label: 'History', icon: History },
  { to: '/statistics', label: 'Statistics', icon: BarChart3 },
  { to: '/achievements', label: 'Achievements', icon: Trophy },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const balance = useAppStore((s) => s.stats.currentBalance);

  return (
    <aside className="hidden md:flex flex-col w-[228px] shrink-0 h-dvh sticky top-0 px-5 py-7 hairline-bottom md:border-r md:border-[var(--border-hairline)]">
      <div className="px-2 mb-10">
        <p className="type-h2" style={{ letterSpacing: '0.02em' }}>DESIRE</p>
        <p className="type-eyebrow mt-1">Earn your distractions</p>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 h-10 rounded-[var(--radius-md)] type-body transition-colors duration-[var(--duration-fast)]',
                isActive
                  ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]',
              )
            }
          >
            <Icon size={17} strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto px-3 py-4 rounded-[var(--radius-md)] bg-[var(--bg-surface)]">
        <p className="type-eyebrow mb-1.5">Balance</p>
        <p className="type-h3 tabular">{formatMinutes(balance)}</p>
      </div>
    </aside>
  );
}
