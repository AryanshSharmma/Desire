import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Download, Upload, RotateCcw } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Toggle } from '@/components/ui/Toggle';
import { Slider } from '@/components/ui/Slider';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { useAppStore } from '@/stores/useAppStore';
import type { Subject } from '@/types';

const ALL_SUBJECTS: { id: Subject; label: string }[] = [
  { id: 'physics', label: 'Physics' },
  { id: 'chemistry', label: 'Chemistry' },
  { id: 'maths', label: 'Maths' },
  { id: 'other', label: 'Other' },
];

function SectionCard({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Card className="mb-4">
      <div className="mb-5">
        <h3 className="type-h3">{title}</h3>
        {description && <p className="type-small mt-1">{description}</p>}
      </div>
      {children}
    </Card>
  );
}

export function SettingsPage() {
  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const exportData = useAppStore((s) => s.exportData);
  const importData = useAppStore((s) => s.importData);
  const resetAll = useAppStore((s) => s.resetAll);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resetOpen, setResetOpen] = useState(false);

  const handleExport = async () => {
    const json = await exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `desire-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (file: File) => {
    const text = await file.text();
    await importData(text);
  };

  const toggleSubject = (id: Subject) => {
    const enabled = settings.subjectsEnabled.includes(id);
    const next = enabled
      ? settings.subjectsEnabled.filter((s) => s !== id)
      : [...settings.subjectsEnabled, id];
    if (next.length === 0) return; // keep at least one subject enabled
    updateSettings({ subjectsEnabled: next });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="pb-10 max-w-xl">
      <header className="mb-8">
        <p className="type-eyebrow mb-2">Preferences</p>
        <h1 className="type-h1">Settings</h1>
      </header>

      <SectionCard title="Minutes per question" description="How much YouTube time one solved question earns.">
        <Slider
          value={settings.minutesPerQuestion}
          min={1}
          max={15}
          onChange={(v) => updateSettings({ minutesPerQuestion: v })}
          formatValue={(v) => `${v} minute${v === 1 ? '' : 's'} / question`}
        />
      </SectionCard>

      <SectionCard title="Daily goal" description="Questions to solve each day.">
        <Slider
          value={settings.dailyGoal.targetQuestions}
          min={5}
          max={100}
          step={5}
          onChange={(v) => updateSettings({ dailyGoal: { targetQuestions: v } })}
          formatValue={(v) => `${v} questions / day`}
        />
      </SectionCard>

      <SectionCard title="Weekly goal" description="Questions to solve each week.">
        <Slider
          value={settings.weeklyGoal.targetQuestions}
          min={20}
          max={500}
          step={10}
          onChange={(v) => updateSettings({ weeklyGoal: { targetQuestions: v } })}
          formatValue={(v) => `${v} questions / week`}
        />
      </SectionCard>

      <SectionCard title="Subjects">
        <div className="flex flex-col gap-4">
          {ALL_SUBJECTS.map((s) => (
            <div key={s.id} className="flex items-center justify-between">
              <span className="type-body">{s.label}</span>
              <Toggle checked={settings.subjectsEnabled.includes(s.id)} onChange={() => toggleSubject(s.id)} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Reduce motion" description="Minimize animation across the app.">
        <div className="flex items-center justify-between">
          <span className="type-body">Reduced motion</span>
          <Toggle
            checked={settings.reducedMotion}
            onChange={(v) => updateSettings({ reducedMotion: v })}
          />
        </div>
      </SectionCard>

      <SectionCard title="Your data" description="Everything lives in this browser's local storage.">
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="secondary" icon={<Download />} onClick={handleExport} className="flex-1">
            Export
          </Button>
          <Button variant="secondary" icon={<Upload />} onClick={() => fileInputRef.current?.click()} className="flex-1">
            Import
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImportFile(file);
              e.target.value = '';
            }}
          />
        </div>
      </SectionCard>

      <SectionCard title="Reset" description="Permanently erase all questions, balance, and achievements.">
        <Button variant="danger" icon={<RotateCcw />} onClick={() => setResetOpen(true)}>
          Reset everything
        </Button>
      </SectionCard>

      <Dialog open={resetOpen} onClose={() => setResetOpen(false)} title="Reset everything?">
        <p className="type-small mt-3 mb-7">
          This permanently deletes your history, balance, and achievements. It cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setResetOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            onClick={async () => {
              await resetAll();
              setResetOpen(false);
            }}
          >
            Reset
          </Button>
        </div>
      </Dialog>
    </motion.div>
  );
}
