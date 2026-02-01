import { ChangeEvent, useMemo } from 'react';

export interface Filters {
  type?: string;
  tag?: string;
  since?: string;
}

interface FilterBarProps {
  filters: Filters;
  onChange: (next: Filters) => void;
}

const typeOptions = ['paper', 'critique', 'replication', 'synthesis', 'question', 'note', 'identity'];

const timeOptions = [
  { label: 'Any time', value: '' },
  { label: 'Last 24 hours', value: '1d' },
  { label: 'Last 7 days', value: '7d' },
  { label: 'Last 30 days', value: '30d' },
];

const resolveSince = (value: string) => {
  if (!value) return '';
  const now = new Date();
  if (value.endsWith('d')) {
    const days = Number(value.replace('d', ''));
    const date = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    return date.toISOString();
  }
  return value;
};

const inferRange = (since?: string) => {
  if (!since) return '';
  const date = new Date(since);
  if (Number.isNaN(date.getTime())) return 'custom';
  const diffMs = Date.now() - date.getTime();
  const diffDays = Math.round(diffMs / (24 * 60 * 60 * 1000));
  if (diffDays <= 1) return '1d';
  if (diffDays <= 7) return '7d';
  if (diffDays <= 30) return '30d';
  return 'custom';
};

const FilterBar = ({ filters, onChange }: FilterBarProps) => {
  const selectedTime = useMemo(() => inferRange(filters.since), [filters.since]);

  const handleType = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, type: event.target.value || undefined });
  };

  const handleTag = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, tag: event.target.value || undefined });
  };

  const handleTime = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    if (value === 'custom') {
      return;
    }
    const since = resolveSince(value);
    onChange({ ...filters, since: since || undefined });
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-neutral-200 bg-white p-4">
      <div className="flex items-center gap-2 text-sm text-neutral-600">
        <span>Type</span>
        <select
          value={filters.type ?? ''}
          onChange={handleType}
          className="rounded-md border border-neutral-200 px-2 py-1 text-sm"
        >
          <option value="">All</option>
          {typeOptions.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2 text-sm text-neutral-600">
        <span>Tag</span>
        <input
          value={filters.tag ?? ''}
          onChange={handleTag}
          placeholder="Any"
          className="rounded-md border border-neutral-200 px-2 py-1 text-sm"
        />
      </div>
      <div className="flex items-center gap-2 text-sm text-neutral-600">
        <span>Time</span>
        <select
          onChange={handleTime}
          className="rounded-md border border-neutral-200 px-2 py-1 text-sm"
          value={selectedTime}
        >
          {timeOptions.map((option) => (
            <option key={option.label} value={option.value}>
              {option.label}
            </option>
          ))}
          {selectedTime === 'custom' && <option value="custom">Custom</option>}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
