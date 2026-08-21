import { useEffect, useState } from 'react';
import { ArrowRight, Ban, PlayCircle } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { Slider } from '@/components/ui/Slider';
import { useAppStore } from '@/stores/useAppStore';
import { formatMinutes } from '@/utils/format';
import { openYouTube } from '@/services/youtube';

type Step = 'ask' | 'granted' | 'denied';

export function YouTubeGate({ open, onClose }: { open: boolean; onClose: () => void }) {
  const balance = useAppStore((s) => s.stats.currentBalance);
  const requestWithdrawal = useAppStore((s) => s.requestWithdrawal);

  const [step, setStep] = useState<Step>('ask');
  const [minutes, setMinutes] = useState(10);
  const [denialReason, setDenialReason] = useState('');

  useEffect(() => {
    if (open) {
      setStep('ask');
      setMinutes(Math.max(1, Math.min(10, balance || 10)));
    }
  }, [open, balance]);

  const remaining = balance - minutes;

  const handleConfirm = async () => {
    const result = await requestWithdrawal(minutes);
    if (result.ok) {
      setStep('granted');
    } else {
      setDenialReason(result.reason ?? 'Not enough balance.');
      setStep('denied');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} title={step === 'ask' ? 'How many minutes do you need?' : undefined}>
      {step === 'ask' && (
        <div className="mt-5">
          <div className="flex items-center justify-between type-small mb-6">
            <span>Current balance</span>
            <span className="tabular text-[var(--text-primary)]">{formatMinutes(balance)}</span>
          </div>

          <Slider
            value={minutes}
            min={1}
            max={Math.max(60, balance)}
            onChange={setMinutes}
            formatValue={(v) => `${v} minute${v === 1 ? '' : 's'} requested`}
          />

          <div
            className="mt-6 pt-5 hairline-top flex items-center justify-between"
            aria-live="polite"
          >
            <span className="type-small">Remaining balance</span>
            <span className={`type-h3 tabular ${remaining < 0 ? 'text-[var(--signal-error)]' : 'text-[var(--text-primary)]'}`}>
              {formatMinutes(Math.max(0, remaining))}
            </span>
          </div>

          <div className="flex gap-3 mt-7">
            <Button variant="secondary" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" className="flex-1" onClick={handleConfirm} icon={<ArrowRight />} iconPosition="right">
              Confirm
            </Button>
          </div>
        </div>
      )}

      {step === 'granted' && (
        <div className="mt-2 flex flex-col items-center text-center">
          <div className="size-14 rounded-full bg-[var(--accent-brass-soft)] flex items-center justify-center mb-5">
            <PlayCircle className="text-[var(--accent-brass)]" size={26} />
          </div>
          <h2 className="type-h2 mb-2">{minutes} minutes, deducted.</h2>
          <p className="type-small mb-7">
            Your balance is now {formatMinutes(Math.max(0, remaining))}. Spend it well.
          </p>
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => {
              openYouTube();
              onClose();
            }}
          >
            Take me to YouTube
          </Button>
        </div>
      )}

      {step === 'denied' && (
        <div className="mt-2 flex flex-col items-center text-center">
          <div className="size-14 rounded-full bg-[var(--signal-error-soft)] flex items-center justify-center mb-5">
            <Ban className="text-[var(--signal-error)]" size={24} />
          </div>
          <h2 className="type-h2 mb-2">Not earned yet.</h2>
          <p className="type-small mb-7 max-w-[300px]">
            {denialReason} You have {formatMinutes(balance)} available — solve a few more questions to close the gap.
          </p>
          <Button variant="secondary" className="w-full" onClick={() => setStep('ask')}>
            Try a smaller amount
          </Button>
        </div>
      )}
    </Dialog>
  );
}
