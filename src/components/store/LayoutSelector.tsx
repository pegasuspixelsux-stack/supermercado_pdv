'use client';

import { Grid2x2, List, Square } from 'lucide-react';

export type Layout = 'cols1' | 'cols2' | 'list';

// Desktop (md+) is always a 4-column grid whatever the saved choice; the selector only applies on phones.
export const LAYOUT_CLASS: Record<Layout, string> = {
  cols2: 'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4',
  cols1: 'grid grid-cols-1 gap-4 max-w-xl mx-auto md:max-w-none md:grid-cols-4',
  list: 'flex flex-col gap-3 max-w-3xl mx-auto md:grid md:grid-cols-4 md:gap-4 md:max-w-none',
};

const OPTIONS: { value: Layout; label: string; Icon: typeof List }[] = [
  { value: 'cols1', label: '1 columna', Icon: Square },
  { value: 'cols2', label: '2 columnas', Icon: Grid2x2 },
  { value: 'list', label: 'Lista', Icon: List },
];

export default function LayoutSelector({ value, onChange }: { value: Layout; onChange: (l: Layout) => void }) {
  return (
    <div role="radiogroup" aria-label="Diseño de la grilla" className="md:hidden inline-flex rounded-full bg-white shadow-sm p-1">
      {OPTIONS.map(({ value: v, label, Icon }) => (
        <button
          key={v}
          role="radio"
          aria-checked={value === v}
          aria-label={label}
          title={label}
          onClick={() => onChange(v)}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${value === v ? 'bg-green-700 text-white' : 'text-[#515154] hover:bg-black/5'}`}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
}
