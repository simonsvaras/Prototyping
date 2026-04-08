import { useState } from 'react';
import './FilterBar.css';

interface FilterField {
  key: string;
  label: string;
  type: 'text' | 'select';
  options?: { label: string; value: string }[];
  placeholder?: string;
  getValue?: (row: Record<string, any>) => string | number | boolean | null | undefined;
}

interface FilterBarProps<T> {
  fields: FilterField[];
  data: T[];
  onFilter: (filtered: T[]) => void;
}

export function FilterBar<T extends Record<string, any>>({ fields, data, onFilter }: FilterBarProps<T>) {
  const [values, setValues] = useState<Record<string, string>>({});

  const handleChange = (key: string, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);

    const filtered = data.filter((row) =>
      fields.every((field) => {
        const v = next[field.key] ?? '';
        if (!v) return true;
        const rawValue = field.getValue ? field.getValue(row) : row[field.key];
        const rowVal = String(rawValue ?? '').toLowerCase();
        return rowVal.includes(v.toLowerCase());
      })
    );
    onFilter(filtered);
  };

  const handleReset = () => {
    setValues({});
    onFilter(data);
  };

  const hasActive = Object.values(values).some((v) => v !== '' && v !== undefined);

  return (
    <div className="filter-bar">
      {fields.map((field) => (
        <div key={field.key} className="filter-field">
          <label className="filter-label">{field.label}</label>
          {field.type === 'select' ? (
            <select
              className="filter-input"
              value={values[field.key] ?? ''}
              onChange={(e) => handleChange(field.key, e.target.value)}
            >
              <option value="">All</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : (
            <input
              className="filter-input"
              type="text"
              placeholder={field.placeholder ?? `Filter by ${field.label}...`}
              value={values[field.key] ?? ''}
              onChange={(e) => handleChange(field.key, e.target.value)}
            />
          )}
        </div>
      ))}
      {hasActive && (
        <button className="filter-reset-btn" onClick={handleReset}>
          Clear filters
        </button>
      )}
    </div>
  );
}
