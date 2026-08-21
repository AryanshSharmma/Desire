import clsx from 'clsx';

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
  className?: string;
}

export function Slider({ value, min, max, step = 1, onChange, formatValue, className }: SliderProps) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className={clsx('w-full', className)}>
      <div className="relative h-6 flex items-center">
        <div className="absolute inset-x-0 h-[2px] rounded-full bg-[var(--bg-elevated-hover)]" />
        <div
          className="absolute h-[2px] rounded-full bg-[var(--accent-brass)]"
          style={{ width: `${percent}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={clsx(
            'relative w-full appearance-none bg-transparent cursor-pointer',
            '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-4',
            '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--text-primary)]',
            '[&::-webkit-slider-thumb]:shadow-[var(--shadow-sm)] [&::-webkit-slider-thumb]:transition-transform',
            '[&::-webkit-slider-thumb]:hover:scale-110',
            '[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0',
            '[&::-moz-range-thumb]:bg-[var(--text-primary)]',
          )}
        />
      </div>
      {formatValue && <div className="type-small tabular mt-1">{formatValue(value)}</div>}
    </div>
  );
}
