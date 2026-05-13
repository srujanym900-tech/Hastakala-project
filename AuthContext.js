/* src/components/Income.css — Hasta-Kala Artisan Theme */

/* ── Filter pill switcher ─────────────────────────────────── */
.filter-row {
  display: flex;
  gap: 0;
  margin-bottom: 1.25rem;
  background: var(--surface2);
  border: 1.5px solid var(--border);
  border-radius: 99px;
  padding: .25rem;
}

.filter-btn {
  flex: 1;
  padding: .55rem .5rem;
  background: transparent;
  border: none;
  border-radius: 99px;
  color: var(--muted);
  font-family: 'DM Sans', sans-serif;
  font-size: .82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all .2s;
  text-align: center;
}

.filter-btn.active {
  background: var(--saffron);
  color: #fff;
  box-shadow: 0 2px 10px var(--saffron-glow);
}
.filter-btn:not(.active):hover {
  color: var(--saffron-dk);
}

/* ── Income Summary Banner ───────────────────────────────── */
.income-summary {
  background: linear-gradient(135deg, rgba(232,130,26,.12), rgba(201,148,43,.07));
  border: 1.5px solid rgba(232,130,26,.25);
  border-radius: var(--radius);
  padding: 1.2rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
  box-shadow: 0 4px 16px rgba(232,130,26,.08);
}

.income-summary-label {
  font-family: 'DM Sans', sans-serif;
  font-size: .72rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .07em;
  font-weight: 700;
}

.income-summary-amount {
  font-family: 'Noto Serif', serif;
  font-size: 1.9rem;
  font-weight: 700;
  color: var(--saffron-dk);
  line-height: 1;
  margin-top: .15rem;
}

.income-summary-count {
  font-family: 'DM Sans', sans-serif;
  font-size: .78rem;
  color: var(--muted);
  margin-top: .2rem;
}

/* ── Sales List ───────────────────────────────────────────── */
.sales-list {
  display: flex;
  flex-direction: column;
  gap: .65rem;
}

.sale-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: .9rem 1rem;
  display: flex;
  align-items: center;
  gap: .85rem;
  animation: fadeUp .3s ease;
  box-shadow: 0 2px 8px rgba(44,26,14,0.05);
  transition: box-shadow .2s, transform .2s;
}
.sale-card:hover {
  box-shadow: 0 6px 20px rgba(44,26,14,0.10);
  transform: translateY(-1px);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Mini circle photo */
.sale-card-dot {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  flex-shrink: 0;
  background-size: cover;
  background-position: center;
  background-color: var(--surface2);
  border: 2px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.sale-card-body { flex: 1; min-width: 0; }

.sale-card-item {
  font-family: 'DM Sans', sans-serif;
  font-size: .95rem;
  font-weight: 700;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sale-card-meta {
  font-family: 'DM Sans', sans-serif;
  font-size: .73rem;
  color: var(--muted);
  margin-top: .15rem;
  display: flex;
  align-items: center;
  gap: .5rem;
}

/* Color dot inline */
.sale-color-dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1px solid rgba(0,0,0,0.12);
  flex-shrink: 0;
}

.sale-card-right {
  display: flex;
  align-items: center;
  gap: .6rem;
  flex-shrink: 0;
}

.sale-card-price {
  font-family: 'Noto Serif', serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--teal);
}

/* Trash delete button */
.sale-delete-btn {
  background: transparent;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--muted);
  font-size: .8rem;
  transition: all .2s;
  flex-shrink: 0;
}
.sale-delete-btn:hover {
  background: var(--terracotta);
  color: #fff;
  border-color: var(--terracotta);
}

/* Color badge */
.badge-purple {
  background: rgba(26,107,94,.1);
  color: var(--teal);
  padding: .18rem .55rem;
  border-radius: 99px;
  font-size: .68rem;
  font-weight: 700;
  font-family: 'DM Sans', sans-serif;
}

/* ── No Results ───────────────────────────────────────────── */
.no-results {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--muted);
}
.no-results .no-icon { font-size: 2.5rem; margin-bottom: .5rem; }
.no-results p { font-size: .88rem; font-family: 'DM Sans', sans-serif; }

/* ── Analytics cards ─────────────────────────────────────── */
.analytics-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: .75rem;
  margin-bottom: 1.25rem;
  animation: fadeUp .3s ease;
}

.analytics-card {
  background: linear-gradient(135deg, rgba(232,130,26,.1), rgba(232,130,26,.04));
  border: 1.5px solid rgba(232,130,26,.2);
  border-radius: var(--radius);
  padding: 1.1rem 1rem;
  text-align: center;
  transition: transform .2s, box-shadow .2s;
}
.analytics-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(232,130,26,.15);
}

.analytics-icon { font-size: 1.4rem; margin-bottom: .35rem; }

.analytics-value {
  font-family: 'Noto Serif', serif;
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--saffron-dk);
  line-height: 1;
}

.analytics-label {
  font-family: 'DM Sans', sans-serif;
  font-size: .68rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .06em;
  font-weight: 700;
  margin-top: .3rem;
}
