import { useEffect } from 'react';
import { useRoutes, BrowserRouter } from 'react-router-dom';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { routes } from '@/app/router';
import { useAppStore } from '@/stores/useAppStore';
import { dbService } from '@/services/db';

function AppRoutes() {
  return useRoutes(routes);
}

function Splash() {
  return (
    <div className="flex items-center justify-center min-h-dvh bg-[var(--bg-void)]">
      <motion.p
        className="type-h1"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        Desire
      </motion.p>
    </div>
  );
}

function StartupError({ message, onRetry }: { message: string; onRetry: () => void }) {
  const handleReset = async () => {
    // Last resort: wipe local storage for this app and reload, in case the
    // database itself is in a state the app can't recover from on its own.
    await dbService.clearAll().catch(() => {});
    window.location.reload();
  };

  return (
    <div className="flex items-center justify-center min-h-dvh bg-[var(--bg-void)] px-6">
      <div className="max-w-sm text-center">
        <p className="type-eyebrow mb-3 text-[var(--signal-error)]">Couldn't start DESIRE</p>
        <p className="type-body text-[var(--text-secondary)] mb-1">{message}</p>
        <p className="type-small mb-7">
          This is usually a local IndexedDB issue in this browser, not a bug in your code.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onRetry}
            className="h-10 rounded-[var(--radius-md)] bg-[var(--accent-brass)] text-[var(--text-on-accent)] type-body font-medium"
          >
            Try again
          </button>
          <button
            onClick={handleReset}
            className="h-10 rounded-[var(--radius-md)] border border-[var(--border-hairline-strong)] text-[var(--text-secondary)] type-body flex items-center justify-center gap-2"
          >
            <RotateCcw size={15} /> Clear local data and reload
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const ready = useAppStore((s) => s.ready);
  const initError = useAppStore((s) => s.initError);
  const init = useAppStore((s) => s.init);

  useEffect(() => {
    init();
  }, [init]);

  if (initError) return <StartupError message={initError} onRetry={init} />;
  if (!ready) return <Splash />;

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
