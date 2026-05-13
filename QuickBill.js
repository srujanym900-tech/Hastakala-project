/* src/components/Dashboard.css — Hasta-Kala Artisan Theme */

/* ── Today's Revenue Bar ──────────────────────────────────── */
.today-revenue-bar {
  background: linear-gradient(135deg, rgba(232,130,26,.12), rgba(201,148,43,.08));
  border: 1.5px solid rgba(232,130,26,.25);
  border-radius: var(--radius);
  padding: 1.1rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
  animation: fadeUp .4s ease;
  box-shadow: 0 4px 16px rgba(232,130,26,.08);
}

.trb-left {
  display: flex;
  align-items: center;
  gap: .75rem;
}

.trb-icon { font-size: 1.8rem; }

.trb-amount {
  font-family: 'Noto Serif', serif;
  font-size: 1.65rem;
  font-weight: 700;
  color: var(--saffron-dk);
  line-height: 1.1;
}

.trb-label {
  font-family: 'DM Sans', sans-serif;
  font-size: .68rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .07em;
  font-weight: 600;
}

.trb-count {
  text-align: right;
}

.trb-count-num {
  font-family: 'Noto Serif', serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--teal);
  display: block;
  line-height: 1;
}

.trb-count-label {
  font-family: 'DM Sans', sans-serif;
  font-size: .63rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .05em;
}

/* ── Empty State ──────────────────────────────────────────── */
.dash-empty {
  text-align: center;
  padding: 3.5rem 1rem;
  animation: fadeUp .5s ease;
}

.dash-empty-icon {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  opacity: .7;
}

.dash-empty-title {
  font-family: 'Noto Serif', serif;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: .3rem;
}

.dash-empty-sub {
  font-family: 'DM Sans', sans-serif;
  font-size: .85rem;
  color: var(--muted);
}

/* ── Split Layout ─────────────────────────────────────────── */
.dash-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

@media (min-width: 420px) {
  .dash-split {
    grid-template-columns: 1.2fr 1fr;
  }
}

.dash-left, .dash-right {
  min-width: 0;
}

/* ── Section headings ─────────────────────────────────────── */
.section-title {
  font-family: 'Noto Serif', serif;
  font-size: .98rem;
  font-weight: 700;
  margin-bottom: .9rem;
  letter-spacing: .01em;
  color: var(--text);
}

/* ── Best Sellers ─────────────────────────────────────────── */
.best-sellers-card {
  margin-bottom: 0;
}

.best-seller-row {
  display: flex;
  align-items: center;
  gap: .65rem;
  padding: .6rem .4rem;
  border-radius: var(--radius-sm);
  border-bottom: 1px solid var(--border);
  transition: all .2s;
  cursor: pointer;
}
.best-seller-row:last-child { border-bottom: none; }
.best-seller-row:hover { background: var(--surface2); }

.best-seller-row.chart-highlight {
  background: rgba(232,130,26,.08);
  box-shadow: inset 2px 0 0 var(--saffron);
}

.best-seller-row.top-item {
  background: linear-gradient(135deg, rgba(232,130,26,.1), rgba(201,148,43,.06));
  border: 1px solid rgba(232,130,26,.2);
  border-radius: var(--radius-sm);
  margin-bottom: .4rem;
}
.best-seller-row.top-item:hover {
  background: rgba(232,130,26,.15);
}

/* Medal badges for top 3 */
.rank-badge {
  min-width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--surface2);
  color: var(--muted);
  font-size: .72rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-family: 'DM Sans', sans-serif;
  transition: all .2s;
}

.rank-badge.medal-gold {
  background: linear-gradient(135deg, #C9942B, #E8BF6A);
  color: #fff;
  box-shadow: 0 2px 8px rgba(201,148,43,.4);
}
.rank-badge.medal-silver {
  background: linear-gradient(135deg, #8A9BA8, #B5C4CF);
  color: #fff;
  box-shadow: 0 2px 8px rgba(138,155,168,.35);
}
.rank-badge.medal-bronze {
  background: linear-gradient(135deg, #A0665C, #C8907A);
  color: #fff;
  box-shadow: 0 2px 8px rgba(160,102,92,.35);
}

/* mini circle photo in best sellers */
.bs-mini-photo {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  background-color: var(--surface2);
  border: 2px solid var(--border);
  flex-shrink: 0;
}

.bs-info { flex: 1; min-width: 0; }
.bs-name {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: .3rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .82rem;
  font-weight: 700;
  color: var(--text);
}
.fire-label {
  font-size: .62rem;
  font-weight: 700;
  color: var(--saffron-dk);
  background: rgba(232,130,26,.15);
  padding: .1rem .4rem;
  border-radius: 99px;
}
.bs-color-badge {
  font-size: .62rem;
  font-weight: 600;
  color: var(--teal);
  background: rgba(26,107,94,.1);
  padding: .1rem .4rem;
  border-radius: 99px;
}
.bs-meta {
  font-family: 'DM Sans', sans-serif;
  font-size: .7rem;
  color: var(--muted);
  margin-top: .1rem;
  display: block;
}

.bs-chevron {
  color: var(--muted-lt);
  font-size: 1.1rem;
  font-weight: 300;
  opacity: .5;
  transition: opacity .2s, transform .2s;
  flex-shrink: 0;
}
.best-seller-row:hover .bs-chevron {
  opacity: 1;
  transform: translateX(2px);
  color: var(--saffron);
}

/* ── Chart Card ──────────────────────────────────────────── */
.chart-card {
  margin-bottom: 0;
}

.chart-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: .75rem;
}

.chart-card-title {
  font-family: 'Noto Serif', serif;
  font-size: .95rem;
  font-weight: 600;
  color: var(--text);
}

.chart-wrapper {
  position: relative;
  max-width: 190px;
  margin: 0 auto;
}

.chart-center-label {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  pointer-events: none;
}

.chart-center-label .total-num {
  font-family: 'Noto Serif', serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--saffron-dk);
}

.chart-center-label .total-txt {
  font-family: 'DM Sans', sans-serif;
  font-size: .62rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .06em;
}

/* ── Detail Panel ────────────────────────────────────────── */
.detail-panel {
  margin-bottom: 1.25rem;
  animation: slideUp .3s cubic-bezier(.34,1.56,.64,1);
  border-color: rgba(232,130,26,.3);
  background: linear-gradient(135deg, rgba(232,130,26,.05), rgba(201,148,43,.03));
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

.detail-header {
  display: flex;
  align-items: center;
  gap: .5rem;
  margin-bottom: 1rem;
}

.detail-item {
  font-family: 'Noto Serif', serif;
  font-size: 1rem;
  font-weight: 700;
  flex: 1;
  color: var(--text);
}

.detail-close {
  background: var(--surface2);
  border: 1.5px solid var(--border);
  border-radius: 8px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted);
  font-size: .75rem;
  cursor: pointer;
  transition: all .2s;
}
.detail-close:hover {
  background: var(--terracotta);
  color: #fff;
  border-color: var(--terracotta);
}

.detail-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: .75rem;
}

.detail-stat {
  text-align: center;
  padding: .65rem .3rem;
  background: var(--surface2);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
}

.detail-stat-val {
  font-family: 'Noto Serif', serif;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--saffron-dk);
  line-height: 1;
}

.detail-stat-label {
  font-family: 'DM Sans', sans-serif;
  font-size: .6rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .04em;
  margin-top: .3rem;
}

/* ── Stock Alerts ─────────────────────────────────────────── */
.stock-alert-card {
  border-color: rgba(193,67,42,.25);
  background: linear-gradient(135deg, rgba(193,67,42,.05), rgba(193,67,42,.02));
  margin-top: 0;
  margin-bottom: 1.25rem;
}

.stock-alert-row {
  display: flex;
  align-items: center;
  gap: .75rem;
  padding: .65rem .3rem;
  border-bottom: 1px solid rgba(193,67,42,.1);
}
.stock-alert-row:last-child { border-bottom: none; }

.stock-mini-photo {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  background-color: var(--surface2);
  border: 2px solid var(--border);
  flex-shrink: 0;
}

.stock-alert-info { flex: 1; min-width: 0; }

.stock-item-name {
  font-family: 'DM Sans', sans-serif;
  font-size: .85rem;
  font-weight: 700;
  color: var(--terracotta);
}

.stock-item-meta {
  font-family: 'DM Sans', sans-serif;
  font-size: .72rem;
  color: var(--muted);
  margin-top: .1rem;
}

/* Stock progress bar */
.stock-progress-wrap {
  margin-top: .4rem;
  height: 5px;
  background: var(--surface2);
  border-radius: 99px;
  overflow: hidden;
  border: 1px solid var(--border);
}
.stock-progress-bar {
  height: 100%;
  border-radius: 99px;
  transition: width .6s ease;
}
.stock-progress-bar.low   { background: linear-gradient(90deg, var(--terracotta), var(--terracotta-lt)); }
.stock-progress-bar.ok    { background: linear-gradient(90deg, var(--teal), var(--teal-lt)); }

.stock-warning-text {
  font-size: .7rem;
  color: var(--terracotta);
  font-weight: 700;
  font-family: 'DM Sans', sans-serif;
  margin-top: .25rem;
}

/* ── Shared animations ──────────────────────────────────────── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

.loading-spinner {
  text-align: center;
  padding: 3rem;
  color: var(--muted);
  font-size: .9rem;
  font-family: 'DM Sans', sans-serif;
}

/* ── Legacy ─────────────────────────────────────────────────── */
.stats-row { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; margin-bottom: 1.25rem; }
.stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 1rem; display: flex; flex-direction: column; gap: .3rem; box-shadow: var(--shadow); }
.stat-icon { font-size: 1.5rem; }
.stat-value { font-size: 1.6rem; font-weight: 700; line-height: 1; }
.stat-label { font-size: .72rem; color: var(--muted); font-weight: 500; text-transform: uppercase; letter-spacing: .06em; }
.empty-state { text-align: center; padding: 3rem 1rem; color: var(--muted); }
.empty-state .empty-icon { font-size: 3rem; margin-bottom: .75rem; }
.empty-state p { font-size: .9rem; }
.legend-list { margin-top: 1.25rem; display: flex; flex-direction: column; gap: .5rem; }
.legend-item { display: flex; align-items: center; gap: .7rem; }
.legend-dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
.legend-name { font-size: .88rem; flex: 1; }
.legend-count { font-size: .88rem; font-weight: 600; color: var(--muted); }
.legend-bar-wrap { flex: 1; height: 5px; background: var(--border); border-radius: 99px; overflow: hidden; }
.legend-bar { height: 100%; border-radius: 99px; transition: width .6s ease; }
.muted-text { color: var(--muted); font-size: .9rem; }
