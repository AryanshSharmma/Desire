import type { RouteObject } from 'react-router-dom';
import { AppLayout } from '@/layouts/AppLayout';
import { HomePage } from '@/pages/HomePage';
import { HistoryPage } from '@/pages/HistoryPage';
import { StatisticsPage } from '@/pages/StatisticsPage';
import { AchievementsPage } from '@/pages/AchievementsPage';
import { SettingsPage } from '@/pages/SettingsPage';

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/history', element: <HistoryPage /> },
      { path: '/statistics', element: <StatisticsPage /> },
      { path: '/achievements', element: <AchievementsPage /> },
      { path: '/settings', element: <SettingsPage /> },
    ],
  },
];
