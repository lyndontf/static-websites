'use client';
import { useState } from 'react';
import { MALAYSIA_LOCATIONS } from '@/lib/locations';

// Searchable location picker backed by MALAYSIA_LOCATIONS. multiple=true renders
// chips + an always-visible search box (caregiver "preferred work locations");
// multiple=false renders a single chip once chosen, replacing the search box
// (job posting "location" — one role, one place).
export default function LocationPicker({ value, onChange, multiple = true, placeholder = 'Search a town or city…' }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const selected = multiple ? (Array.isArray(value) ? value : []) : (value ? [value] : []);

  const suggestions = MALAYSIA_LOCATIONS
    .filter((loc) => loc.toLowerCase().includes(query.toLowerCase()) && !selected.includes(loc))
    .slice(0, 8);

  function pick(loc) {
    onChange(multiple ? [...selected, loc] : loc);
    setQuery('');
    setOpen(false);
  }
  function remove(loc) {
    onChange(multiple ? selected.filter((l) => l !== loc) : '');
  }

  const showInput = multiple || selected.length === 0;

  return (
    <div className="locpicker">
      {selected.length > 0 && (
        <div className="loc-chips">
          {selected.map((loc) => (
            <span className="loc-chip" key={loc}>
              {loc}
              <button type="button" onClick={() => remove(loc)} aria-label={`Remove ${loc}`}>&times;</button>
            </span>
          ))}
        </div>
      )}
      {showInput && (
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            placeholder={placeholder}
          />
          {open && query && (
            <div className="loc-suggestions">
              {suggestions.length ? suggestions.map((loc) => (
                <div className="loc-suggestion" key={loc} onMouseDown={() => pick(loc)}>{loc}</div>
              )) : (
                <div className="loc-suggestion empty">No matching location</div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
