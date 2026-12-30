"use client";

import { useState } from "react";
import { calculateBudget } from "@/lib/budget";
import styles from "./budget.module.css";

const fields = [
  { label: "Design and development", period: "One time", max: 500000 },
  { label: "Other launch costs", period: "One time", max: 100000 },
  { label: "Domain and licences", period: "Yearly", max: 25000 },
  { label: "Hosting", period: "Monthly", max: 10000 },
  { label: "Maintenance", period: "Monthly", max: 50000 },
];
const limit = 1_000_000_000;
const money = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});

export function Budget() {
  const [values, setValues] = useState(fields.map(() => 0));
  const [maxima, setMaxima] = useState(fields.map(field => field.max));
  const budget = calculateBudget(values);

  function reset() {
    setValues(fields.map(() => 0));
    setMaxima(fields.map(field => field.max));
  }

  return (
    <div className={styles.calculator}>
      <section>
        <div className={styles.row}>
          <h2>Your costs (INR)</h2>
          <button type="button" onClick={reset}>Reset all</button>
        </div>
        {fields.map(({ label, period }, index) => {
          const amount = values[index];
          const max = maxima[index];
          const id = "cost-" + index;
          return (
            <div key={label} className={styles.field}>
              <div className={styles.row}>
                <label htmlFor={id}>{label} <small>({period})</small></label>
                <strong>{money.format(amount)}</strong>
              </div>
              <input id={id} type="range" min={0} max={max} step={1} value={amount}
                aria-valuetext={money.format(amount)}
                style={{ backgroundSize: (amount / max * 100) + "% 7px, 100% 7px" }}
                onChange={event => {
                  const next = event.currentTarget.valueAsNumber;
                  setValues(current => current.map((value, i) => i === index ? next : value));
                }} />
              <div className={styles.row}>
                <small>{money.format(0)}</small>
                {amount === max && max < limit && (
                  <button type="button" aria-label={"Increase range for " + label}
                    onClick={() => setMaxima(current => current.map((value, i) =>
                      i === index ? Math.min(limit, value * 10) : value))}>
                    Increase range
                  </button>
                )}
                <small>{money.format(max)}</small>
              </div>
            </div>
          );
        })}
      </section>
      <aside aria-live="polite" aria-atomic="true">
        {budget ? <>
          <h2>First year</h2>
          <output>{money.format(budget.launch + budget.recurring)}</output>
          <div className={styles.row}>One-time costs <strong>{money.format(budget.launch)}</strong></div>
          <div className={styles.row}>Domain and licences <strong>{money.format(values[2])}</strong></div>
          <div className={styles.row}>Hosting and maintenance (12 months) <strong>{money.format(12 * (values[3] + values[4]))}</strong></div>
          <h2>Each following year</h2>
          <output>{money.format(budget.recurring)}</output>
          <p>Assumes the same rates at renewal. Ask for a quote to confirm your project price.</p>
        </> : <p>Reset the sliders to start a new estimate.</p>}
      </aside>
    </div>
  );
}
