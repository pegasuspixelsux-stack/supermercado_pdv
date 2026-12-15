'use client';

export default function CategoryPills({ categories, active, onSelect }: { categories: string[]; active: string; onSelect: (c: string) => void }) {
  return (
    <nav aria-label="Categorías" className="bg-[#F5F5F7] md:bg-green-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {['', ...categories].map((c) => {
          const on = c === active;
          return (
            <button
              key={c || 'all'}
              onClick={() => onSelect(c)}
              aria-pressed={on}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                on ? 'bg-green-950 text-white' : 'bg-white text-[#1D1D1F] shadow-sm hover:bg-green-50'
              }`}
            >
              {c || 'Todos'}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
