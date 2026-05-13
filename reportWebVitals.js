/* src/components/QuickBill.css — Hasta-Kala Artisan Theme */

/* ── Page Header ──────────────────────────────────────────── */
.qb-header {
  text-align: center;
  margin-bottom: 1.25rem;
}

.qb-title {
  font-family: 'Noto Serif', serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--saffron-dk);
  letter-spacing: -.02em;
  line-height: 1.1;
}

.qb-tagline {
  font-family: 'Noto Serif', serif;
  font-size: .82rem;
  color: var(--muted);
  font-style: italic;
  margin-top: .2rem;
}

/* ── Quick Bill Form Card ─────────────────────────────────── */
.quickbill-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem;
  box-shadow: var(--shadow-card);
  /* Top accent stripe on card */
  border-top: 3px solid transparent;
  background-clip: padding-box;
  position: relative;
}
.quickbill-form::before {
  content: '';
  position: absolute;
  top: -3px;
  left: 0; right: 0;
  height: 3px;
  border-radius: var(--radius) var(--radius) 0 0;
  background: linear-gradient(90deg, #E8821A, #C9942B, #C1432A);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: .4rem;
}

.form-group label {
  font-family: 'DM Sans', sans-serif;
  font-size: 11px;
  color: var(--muted);
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* ── Product Cards — Rectangular e-commerce style ────────── */
.product-card-row {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: .25rem .1rem .6rem;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.product-card-row::-webkit-scrollbar { display: none; }

.product-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100px;
  flex-shrink: 0;
  cursor: pointer;
  scroll-snap-align: start;
  border: 2px solid var(--border);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: 0 2px 8px rgba(212,169,106,0.14);
  overflow: hidden;
  transition: border-color .18s, box-shadow .18s, transform .18s;
  padding: 0;
  /* Eliminate 300ms tap delay on mobile */
  touch-action: manipulation;
  /* Prevent long-press image context menu */
  -webkit-user-select: none;
  user-select: none;
}
.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(212,169,106,0.22);
}
.product-card:active { transform: scale(.96); }

.product-card.selected {
  border-color: var(--saffron);
  box-shadow: 0 0 0 2px var(--saffron-glow), 0 6px 16px rgba(232,130,26,0.2);
  background: rgba(232,130,26,0.04);
}

/* Image wrapper */
.product-img-wrap {
  width: 100%;
  height: 88px; /* slightly taller for better photo visibility on mobile */
  overflow: hidden;
  background: var(--bg-warm);
  position: relative;
  flex-shrink: 0;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform .3s;
}
.product-card:hover .product-img { transform: scale(1.05); }

/* Fallback when image fails */
.product-img-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Noto Serif', serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--saffron);
  opacity: .7;
}

/* Product name below image */
.product-name {
  font-family: 'Noto Serif', serif;
  font-size: 10.5px;
  color: var(--text-soft);
  text-align: center;
  line-height: 1.25;
  font-weight: 600;
  padding: .4rem .35rem .45rem;
  word-break: break-word;
}
.product-card.selected .product-name {
  color: var(--saffron-dk);
  font-weight: 700;
}

/* ── Color Swatches ───────────────────────────────────────── */
.color-swatch-row {
  display: flex;
  gap: .55rem;
  flex-wrap: wrap;
  padding: .2rem 0 .15rem;
}

.color-swatch-wrap {
  cursor: pointer;
  transition: transform .18s;
  border-radius: 50%;
  /* 44px minimum touch target on mobile */
  min-width: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: manipulation;
}
.color-swatch-wrap:hover { transform: scale(1.12); }
.color-swatch-wrap:active { transform: scale(.95); }

.color-swatch {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 2.5px solid transparent;
  box-shadow: 0 2px 6px rgba(44,26,14,0.12);
  transition: border-color .2s, box-shadow .2s, transform .2s;
}

.color-swatch-wrap.selected .color-swatch {
  border-color: var(--saffron);
  box-shadow: 0 0 0 2.5px rgba(232,130,26,0.25), 0 3px 10px rgba(44,26,14,0.12);
  transform: scale(1.15);
}

/* Selected color name shown below entire swatch row */
.color-selected-label {
  font-family: 'DM Sans', sans-serif;
  font-size: .72rem;
  font-weight: 700;
  color: var(--saffron-dk);
  margin-top: .25rem;
  letter-spacing: .03em;
}

/* Inline color dot (in sale pill) */
.color-preview {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-left: 5px;
  border: 1px solid rgba(0,0,0,0.1);
  vertical-align: middle;
  flex-shrink: 0;
}

/* ── Price Input ──────────────────────────────────────────── */
.price-input {
  display: flex;
  align-items: center;
  background: var(--bg);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 0 1rem;
  transition: border-color .2s, box-shadow .2s;
}
.price-input:focus-within {
  border-color: var(--saffron);
  box-shadow: 0 0 0 3px var(--saffron-glow);
}

.price-input .rupee {
  color: var(--saffron-dk);
  font-size: 1.15rem;
  font-weight: 700;
  margin-right: 5px;
  font-family: 'Noto Serif', serif;
}

.price-input input {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--text);
  padding: .85rem 0;
  outline: none;
  font-size: 1rem;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
}

/* ── Save / Record Sale Button ────────────────────────────── */
.save-btn {
  width: 100%;
  margin-top: .2rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  padding: 1rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #C96B0E 0%, #E8821A 50%, #F5A84B 100%);
  color: #fff;
  cursor: pointer;
  letter-spacing: .02em;
  box-shadow: 0 4px 16px rgba(232,130,26,0.32);
  transition: all .2s;
  /* Eliminate tap delay */
  touch-action: manipulation;
  /* Minimum touch target */
  min-height: 50px;
}
.save-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(232,130,26,0.38);
  filter: brightness(1.05);
}
.save-btn:active { transform: scale(.97); }
.save-btn:disabled { opacity: .5; cursor: not-allowed; transform: none; filter: none; }

/* ── Recent Sales ─────────────────────────────────────────── */
.recent-sales { margin-top: 1.5rem; }

.section-heading {
  font-family: 'Noto Serif', serif;
  font-size: .78rem;
  color: var(--muted);
  margin-bottom: .75rem;
  text-transform: uppercase;
  letter-spacing: .07em;
  font-weight: 600;
}

.sale-pill {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: .7rem .9rem;
  margin-bottom: .5rem;
  box-shadow: 0 2px 6px rgba(212,169,106,0.1);
}

.sale-pill-left {
  display: flex;
  align-items: center;
  gap: .65rem;
}

/* Mini circle photo in sale pill */
.sale-pill-photo-wrap {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--border);
  flex-shrink: 0;
  background: var(--bg-warm);
}
.sale-pill-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.sale-pill-photo-fb {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Noto Serif', serif;
  font-size: .85rem;
  font-weight: 700;
  color: var(--saffron);
}

.sale-pill-info { display: flex; flex-direction: column; }

.sale-pill-item {
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: .85rem;
  color: var(--text);
}

.sale-pill-color {
  font-size: .72rem;
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: .05rem;
}

.sale-pill-right {
  display: flex;
  align-items: center;
  gap: .6rem;
}

.sale-pill-price {
  font-family: 'Noto Serif', serif;
  font-weight: 700;
  font-size: .95rem;
  color: var(--teal);
}

/* Delete button */
.delete-btn {
  background: transparent;
  color: var(--muted-lt);
  border: 1.5px solid var(--border);
  padding: 4px 8px;
  border-radius: 7px;
  cursor: pointer;
  font-size: .78rem;
  transition: all .18s;
  line-height: 1;
}
.delete-btn:hover {
  background: var(--terracotta);
  color: #fff;
  border-color: var(--terracotta);
}