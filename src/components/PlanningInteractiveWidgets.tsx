import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

interface ChecklistItem {
  id: string;
  phase: string;
  label: string;
}

const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: 'chk-1', phase: 'Early Prep', label: 'Set total holiday budget across gifts, food, travel & postage' },
  { id: 'chk-2', phase: 'Early Prep', label: 'Confirm travel dates & guest bedroom linens' },
  { id: 'chk-3', phase: 'Early Prep', label: 'Test string lights & audit wrapping paper / matte tape' },
  { id: 'chk-4', phase: 'Early Dec', label: 'Order custom, artisan, or international ship gifts' },
  { id: 'chk-5', phase: 'Early Dec', label: 'Mail international greeting cards & domestic parcels' },
  { id: 'chk-6', phase: 'Mid Dec', label: 'Wrap incoming parcels promptly & label gift tags' },
  { id: 'chk-7', phase: 'Mid Dec', label: 'Stock pantry staples, butter, spices & shelf-stable drinks' },
  { id: 'chk-8', phase: 'Final Week', label: 'Thaw frozen roast safely in refrigerator (24h per 2.2kg / 5lb)' },
  { id: 'chk-9', phase: 'Final Week', label: 'Prep cranberry relish, dressings & overnight breakfast strata' },
  { id: 'chk-10', phase: 'Final Week', label: 'Empty dishwasher & set out dining linens on Christmas Eve' },
];

export function LiveChristmasCountdown() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const targetInfo = useMemo(() => {
    const year = now.getFullYear();
    let targetYear = year;
    const dec25ThisYear = new Date(year, 11, 25, 0, 0, 0);
    if (now.getTime() > dec25ThisYear.getTime() + 86400000) {
      targetYear = year + 1;
    }
    const target = new Date(targetYear, 11, 25, 0, 0, 0);
    const diffMs = Math.max(0, target.getTime() - now.getTime());
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const dayOfWeek = target.toLocaleDateString('en-US', { weekday: 'long' });
    const isChristmasDay = now.getMonth() === 11 && now.getDate() === 25;

    return { targetYear, days, hours, minutes, dayOfWeek, isChristmasDay };
  }, [now]);

  return (
    <div className="bg-white border border-[#E5DDD0] rounded-md p-6">
      <div className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold mb-2">
        Live Seasonal Clock · {targetInfo.targetYear}
      </div>
      <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-3">
        {targetInfo.isChristmasDay
          ? `Merry Christmas ${targetInfo.targetYear}`
          : `Countdown to Christmas ${targetInfo.targetYear}`}
      </h3>
      <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#E5DDD0] text-center">
        <div>
          <div className="font-serif text-3xl font-semibold text-[#143D2B] tabular-nums">{targetInfo.days}</div>
          <div className="text-xs text-[#57534E] mt-1">Days</div>
        </div>
        <div>
          <div className="font-serif text-3xl font-semibold text-[#143D2B] tabular-nums">{targetInfo.hours}</div>
          <div className="text-xs text-[#57534E] mt-1">Hours</div>
        </div>
        <div>
          <div className="font-serif text-3xl font-semibold text-[#143D2B] tabular-nums">{targetInfo.minutes}</div>
          <div className="text-xs text-[#57534E] mt-1">Minutes</div>
        </div>
      </div>
      <p className="text-xs text-[#57534E] mt-3 leading-relaxed">
        December 25, {targetInfo.targetYear} falls on a <strong className="text-[#1C1917]">{targetInfo.dayOfWeek}</strong>.
      </p>
    </div>
  );
}

export function InteractiveHolidayChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('yuletide_checklist_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('yuletide_checklist_v1', JSON.stringify(checkedIds));
    } catch {
      // Ignore storage limits in private mode
    }
  }, [checkedIds]);

  const toggle = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="bg-white border border-[#E5DDD0] rounded-md p-6">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5DDD0]">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Interactive Tracker</div>
          <h3 className="font-serif text-xl font-semibold text-[#1C1917] mt-1">Holiday Preparation Checklist</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#57534E] tabular-nums">
            {checkedIds.length} / {DEFAULT_CHECKLIST.length} done
          </span>
          {checkedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              className="inline-flex items-center gap-1 text-xs text-[#57534E] hover:text-[#6B1D2F] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <ul className="divide-y divide-[#E5DDD0] mt-2">
        {DEFAULT_CHECKLIST.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="w-full py-3 flex items-start gap-3 text-left group cursor-pointer"
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-[#143D2B] border-[#143D2B] text-[#FAF7F2]'
                      : 'border-[#D6CEBE] bg-[#FAF7F2] group-hover:border-[#6B1D2F]'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5" />}
                </span>
                <div className="flex-1 min-w-0">
                  <span className={`text-sm leading-snug block ${isChecked ? 'line-through text-[#78716C]' : 'text-[#1C1917]'}`}>
                    {item.label}
                  </span>
                  <span className="text-xs text-[#57534E]">{item.phase}</span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'GBP', symbol: '£' },
  { code: 'CAD', symbol: 'C$' },
  { code: 'AUD', symbol: 'A$' },
  { code: 'NZD', symbol: 'NZ$' },
];

export function InteractiveBudgetPlanner() {
  const [currencyCode, setCurrencyCode] = useState('USD');
  const [amounts, setAmounts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('yuletide_budget_v1');
      return saved
        ? JSON.parse(saved)
        : {
            gifts: 400,
            food: 200,
            travel: 120,
            wrapping: 40,
            decor: 40,
          };
    } catch {
      return { gifts: 400, food: 200, travel: 120, wrapping: 40, decor: 40 };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('yuletide_budget_v1', JSON.stringify(amounts));
    } catch {
      // Ignore storage failures
    }
  }, [amounts]);

  const symbol = CURRENCIES.find((c) => c.code === currencyCode)?.symbol ?? '$';
  const total = Object.values(amounts).reduce((sum, val) => sum + (Number.isFinite(val) ? val : 0), 0);

  const fields = [
    { key: 'gifts', label: 'Gifts & Stockings' },
    { key: 'food', label: 'Christmas Dinner & Baking' },
    { key: 'travel', label: 'Travel, Fuel & Hosting' },
    { key: 'wrapping', label: 'Cards, Postage & Wrapping' },
    { key: 'decor', label: 'Fresh Greenery & Decor' },
  ];

  return (
    <div className="bg-white border border-[#E5DDD0] rounded-md p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DDD0]">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Interactive Calculator</div>
          <h3 className="font-serif text-xl font-semibold text-[#1C1917] mt-1">Holiday Budget Planner</h3>
        </div>
        <div className="flex items-center gap-1 bg-[#F2ECE1] p-1 rounded-md">
          {CURRENCIES.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCurrencyCode(c.code)}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                currencyCode === c.code ? 'bg-white text-[#143D2B] shadow-xs' : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {c.code}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 mt-4">
        {fields.map((field) => (
          <label key={field.key} className="flex items-center justify-between gap-4 text-sm">
            <span className="text-[#1C1917]">{field.label}</span>
            <div className="relative w-32">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#57534E]">{symbol}</span>
              <input
                type="number"
                min={0}
                step={10}
                value={amounts[field.key] ?? 0}
                onChange={(e) =>
                  setAmounts((prev) => ({
                    ...prev,
                    [field.key]: Math.max(0, Number(e.target.value) || 0),
                  }))
                }
                className="w-full pl-9 pr-3 py-1.5 text-right border border-[#E5DDD0] rounded bg-[#FAF7F2] text-[#1C1917] tabular-nums focus:outline-none focus:border-[#143D2B]"
              />
            </div>
          </label>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-[#E5DDD0] flex items-center justify-between">
        <span className="text-sm font-medium text-[#57534E]">Planned Holiday Total</span>
        <span className="font-serif text-2xl font-semibold text-[#143D2B] tabular-nums">
          {symbol}
          {total.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
