import { MAKES, BODIES, CONDITIONS, PRICE_RANGE, YEAR_RANGE, DEFAULT_FILTERS } from '../data/inventory';
import { naira } from '../data/business';
import './Filters.css';

const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function CheckGroup({ title, options, value, onChange }) {
  return (
    <fieldset className="fl-group">
      <legend>{title}</legend>
      {options.map((o) => (
        <label key={o} className="fl-check">
          <input type="checkbox" checked={value.includes(o)} onChange={() => onChange(toggle(value, o))} />
          <span>{o}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default function Filters({ value: f, onChange }) {
  const set = (patch) => onChange({ ...f, ...patch });
  const years = [];
  for (let y = YEAR_RANGE[0]; y <= YEAR_RANGE[1]; y++) years.push(y);

  return (
    <div className="filters">
      <CheckGroup title="Make" options={MAKES} value={f.makes} onChange={(makes) => set({ makes })} />
      <CheckGroup title="Body" options={BODIES} value={f.bodies} onChange={(bodies) => set({ bodies })} />
      <CheckGroup title="Condition" options={CONDITIONS} value={f.conditions} onChange={(conditions) => set({ conditions })} />

      <fieldset className="fl-group">
        <legend>
          Price <span>{naira(f.price[0])} – {naira(f.price[1])}</span>
        </legend>
        <div className="fl-range">
          <input
            type="range"
            min={PRICE_RANGE[0]}
            max={PRICE_RANGE[1]}
            step={0.5}
            value={f.price[0]}
            onChange={(e) => set({ price: [Math.min(Number(e.target.value), f.price[1]), f.price[1]] })}
            aria-label="Minimum price"
          />
          <input
            type="range"
            min={PRICE_RANGE[0]}
            max={PRICE_RANGE[1]}
            step={0.5}
            value={f.price[1]}
            onChange={(e) => set({ price: [f.price[0], Math.max(Number(e.target.value), f.price[0])] })}
            aria-label="Maximum price"
          />
        </div>
      </fieldset>

      <fieldset className="fl-group">
        <legend>Year from</legend>
        <div className="chips">
          {years
            .filter((y) => y % 2 === 0 || y === YEAR_RANGE[0])
            .map((y) => (
              <button type="button" key={y} className={f.minYear === y ? 'on' : ''} onClick={() => set({ minYear: y })}>
                {y}
              </button>
            ))}
        </div>
      </fieldset>

      <button type="button" className="fl-clear" onClick={() => onChange(DEFAULT_FILTERS)}>
        Clear all
      </button>
    </div>
  );
}
