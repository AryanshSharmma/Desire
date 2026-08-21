import type { ReactNode } from 'react';
import { Card, CardLabel } from '@/components/ui/Card';
import clsx from 'clsx';

interface StatCardProps {
  label: string;
  value: string;
  caption?: string;
  icon?: ReactNode;
  accent?: boolean;
}

export function StatCard({ label, value, caption, icon, accent }: StatCardProps) {
  return (
    <Card className="animate-fade-rise">
      <div className="flex items-start justify-between mb-4">
        <CardLabel className="mb-0">{label}</CardLabel>
        {icon && (
          <span className={clsx('[&>svg]:size-4', accent ? 'text-[var(--accent-brass)]' : 'text-[var(--text-tertiary)]')}>
            {icon}
          </span>
        )}
      </div>
      <p className="type-stat tabular">{value}</p>
      {caption && <p className="type-small mt-1.5">{caption}</p>}
    </Card>
  );
}
