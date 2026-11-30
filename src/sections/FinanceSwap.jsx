import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { INVENTORY, carName, PRICE_RANGE } from '../data/inventory';
import { waUrl, naira } from '../data/business';
import { financePlan, formatNaira, FINANCE_DEFAULTS } from '../lib/finance';
import { WhatsAppIcon } from '../components/Icons.jsx';
import './FinanceSwap.css';

const TENURES = [6, 12, 18, 24];

export default function FinanceSwap() {
  const [params] = useSearchParams();
  const preset = INVENTORY.find((c) => c.id === params.get('car'));
  const [carId, setCarId] = useState(preset?.id || INVENTORY[1].id);
  const [custom, setCustom] = useState(20);
  const [deposit, setDeposit] = useState(FINANCE_DEFAULTS.depositPct);
  const [months, setMonths] = useState(FINANCE_DEFAULTS.months);
  const [rate, setRate] = useState(FINANCE_DEFAULTS.annualRate);
  const [swap, setSwap] = useState({ mine: '', want: '' });

  const car = INVENTORY.find((c) => c.id === carId);
  const price = car ? car.price : custom;
  const plan = useMemo(() => financePlan({ price, depositPct: deposit, months, annualRate: rate }), [price, deposit, months, rate]);

  const applyFinance = () =>
    window.open(
      waUrl(
        `Hello Sete Leah, I'm interested in car finance for ${car ? carName(car) : `a car around ${naira(price)}`}.\nDeposit: ${deposit}% (${formatNaira(plan.deposit)})\nTenure: ${months} months\nEstimated monthly: ${formatNaira(plan.monthly)}`,
      ),
      '_blank',
    );

  const requestSwap = (e) => {
    e.preventDefault();
    if (!swap.mine.trim()) return;
    window.open(waUrl(`Hello Sete Leah, I'd like to swap my car.\nMy car: ${swap.mine.trim()}\nI want: ${swap.want.trim() || 'Open to suggestions'}`), '_blank');
  };

  return (
    <section className="finance container" id="finance">
      <div className="sec-head" data-reveal>
        <div>
          <span className="label">Finance &amp; swap</span>
          <h2 className="h-lg">
            Drive now, <span className="gold-text">pay smart.</span>
          </h2>
        </div>
        <p className="lede">Spread the cost with car finance, or trade in your current car and top up the difference.</p>
      </div>

      <div className="fs-grid">
        {/* ---- finance calculator ---- */}
        <div className="fs-card calc" data-reveal>
          <h3>Car finance calculator</h3>
          <label className="field">
            <span>Car</span>
            <select value={carId} onChange={(e) => setCarId(e.target.value)}>
              {INVENTORY.map((c) => (
                <option key={c.id} value={c.id}>
                  {carName(c)} · {naira(c.price)}
                </option>
              ))}
              <option value="custom">Another car / custom price</option>
            </select>
          </label>

          {carId === 'custom' && (
            <label className="field">
              <span>Car price · {naira(custom)}</span>
              <input type="range" min={PRICE_RANGE[0]} max={80} step={0.5} value={custom} onChange={(e) => setCustom(Number(e.target.value))} />
            </label>
          )}

          <label className="field">
            <span>Deposit · {deposit}%</span>
            <input type="range" min={20} max={80} step={5} value={deposit} onChange={(e) => setDeposit(Number(e.target.value))} />
          </label>

          <div className="field">
            <span>Tenure</span>
            <div className="chips">
              {TENURES.map((m) => (
                <button type="button" key={m} className={m === months ? 'on' : ''} onClick={() => setMonths(m)}>
                  {m} months
                </button>
              ))}
            </div>
          </div>

          <label className="field">
            <span>Interest rate · {rate}% p.a.</span>
            <input type="range" min={0} max={40} step={1} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          </label>

          <div className="fs-result">
            <div>
              <span>Deposit</span>
              <strong>{formatNaira(plan.deposit)}</strong>
            </div>
            <div>
              <span>Financed</span>
              <strong>{formatNaira(plan.loan)}</strong>
            </div>
            <div className="big">
              <span>Monthly</span>
              <strong>{formatNaira(plan.monthly)}</strong>
            </div>
          </div>
          <button className="btn" onClick={applyFinance}>
            <WhatsAppIcon /> Apply on WhatsApp
          </button>
          <p className="fs-note">Indicative only. Final rate and terms depend on approval by our finance partner.</p>
        </div>

        {/* ---- car swap ---- */}
        <form className="fs-card swap" onSubmit={requestSwap} data-reveal>
          <img src="/images/keys-handover.jpg" alt="" loading="lazy" />
          <div className="swap-body">
            <h3>
              Swap your car, <em>upgrade today.</em>
            </h3>
            <ol>
              <li>Tell us what you drive</li>
              <li>We inspect &amp; value it</li>
              <li>Top up the difference and drive off</li>
            </ol>
            <label className="field">
              <span>Your car</span>
              <input value={swap.mine} onChange={(e) => setSwap((s) => ({ ...s, mine: e.target.value }))} placeholder="e.g. 2012 Toyota Camry" />
            </label>
            <label className="field">
              <span>Car you want</span>
              <input value={swap.want} onChange={(e) => setSwap((s) => ({ ...s, want: e.target.value }))} placeholder="e.g. 2019 Highlander XLE" />
            </label>
            <button className="btn" type="submit">
              <WhatsAppIcon /> Get a swap quote
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
