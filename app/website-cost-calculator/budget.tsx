"use client";

import { useState } from "react";
import { calculateBudget } from "@/lib/budget";
import styles from "../services/services.module.css";

const fields = ["Design and development (one time)", "Other launch costs (one time)", "Domain and licences (annual)", "Hosting (monthly)", "Maintenance (monthly)"];
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export function Budget() {
  const [values, setValues] = useState(fields.map(() => ""));
  const budget = calculateBudget(values.map(Number));
  return <div className={styles.grid}>
    <section>
      <h2>Your costs (INR)</h2>
      {fields.map((field, index) => <label key={field}>{field}
        <input type="number" min="0" max="1000000000" step="any" placeholder="0" value={values[index]}
          onChange={event => setValues(values.map((v, i) => i === index ? event.target.value : v))} />
      </label>)}
      <button type="button" onClick={() => setValues(fields.map(() => ""))}>Clear amounts</button>
    </section>
    <aside aria-live="polite" aria-atomic="true">
      {budget ? <>
        <h2>First year</h2>
        <output>{money.format(budget.launch + budget.recurring)}</output>
        <p>One-time costs of {money.format(budget.launch)} plus 12 months of running costs.</p>
        <h2>Each following year</h2>
        <output>{money.format(budget.recurring)}</output>
        <p>Assumes the same rates at renewal. Ask for a quote to confirm your project price.</p>
      </> : <p>Enter an amount between ₹0 and ₹1,00,00,00,000 in each field.</p>}
    </aside>
  </div>;
}
