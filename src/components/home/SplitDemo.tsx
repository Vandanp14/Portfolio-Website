import { useState } from 'react';
import { parseAmountToCents, splitCents } from '../../lib/split';
import { SectionTitle, Shell } from '../primitives';

const PEOPLE = [3, 4, 6, 7];

const money = (cents: number) => `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** A small live demo of the largest-remainder rule Evenly uses. */
export function SplitDemo() {
  const [amount, setAmount] = useState('100.00');
  const [people, setPeople] = useState(3);

  const cents = parseAmountToCents(amount);
  const shares = cents === null ? null : splitCents(cents, people);
  const base = shares ? Math.floor(cents! / people) : 0;

  return (
    <section className="split" aria-labelledby="split-title">
      <Shell>
        <SectionTitle id="split-title">Try how Evenly splits a bill</SectionTitle>
        <p className="split-note">
          Evenly stores money as integer cents and splits by largest remainder, so the shares always add back to the total.
          This is a small demo of that rule.
        </p>
        <div className="split-controls">
          <label className="split-field">
            <span>Amount</span>
            <input
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              autoComplete="off"
            />
          </label>
          <div className="split-field" role="group" aria-label="People">
            <span>People</span>
            <div className="split-pills">
              {PEOPLE.map((n) => (
                <button key={n} type="button" aria-pressed={people === n} onClick={() => setPeople(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="split-result">
          {shares === null ? (
            <p className="split-empty">Type an amount above zero.</p>
          ) : (
            <ul key={`${cents}-${people}`}>
              {shares.map((share, i) => {
                const extra = share > base;
                return (
                  <li key={i} className={extra ? 'flash' : undefined}>
                    <span>Person {i + 1}</span>
                    <span>
                      {money(share)}
                      {extra && <em> +1¢ remainder</em>}
                    </span>
                  </li>
                );
              })}
              <li className="split-total">
                <span aria-live="polite" aria-atomic="true">Adds up to {money(shares.reduce((a, b) => a + b, 0))}</span>
              </li>
            </ul>
          )}
        </div>
      </Shell>
    </section>
  );
}
