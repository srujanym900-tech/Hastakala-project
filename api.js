import React, { useState } from "react";
import { createSale, deleteSale } from "../services/api";
import "./QuickBill.css";

// ── Item names updated to traditional Indian handicraft names ──
const ITEMS = [
  "Banana Fiber Bag",
  "Warli Keychain",
  "Madhubani Wallet",
  "Zardozi Potli",
  "Jute Pouch",
  "Khadi Bottle Cover",
  "Dhokra Bracelet",
  "Terracotta Earring",
];

const COLORS = [
  { name: "Red",    hex: "#ef4444" },
  { name: "Blue",   hex: "#3b82f6" },
  { name: "Green",  hex: "#22c55e" },
  { name: "Yellow", hex: "#eab308" },
  { name: "Pink",   hex: "#ec4899" },
  { name: "Purple", hex: "#a855f7" },
  { name: "Black",  hex: "#1c1c1c" },
  { name: "White",  hex: "#f5f5f5" },
  { name: "Brown",  hex: "#92400e" },
  { name: "Orange", hex: "#f97316" },
];

// ── Authentic Wikimedia Commons photo URLs — actual Indian handicrafts ──
const ITEM_PHOTOS = {
  // Banana fiber woven baskets & bag — authentic banana stem craft
  "Banana Fiber Bag":    "https://upload.wikimedia.org/wikipedia/commons/a/aa/Banana_Fiber_Woven_Baskets_and_Handcrafted_Bag.jpg",
  // Warli tribal folk painting from Maharashtra
  "Warli Keychain":      "https://upload.wikimedia.org/wikipedia/commons/a/a3/Warli_painting.jpg",
  // Madhubani folk art painting from Bihar
  "Madhubani Wallet":    "https://upload.wikimedia.org/wikipedia/commons/8/8b/Madhubani_Painting.jpg",
  // Zardozi gold thread embroidery — Lucknow craft
  "Zardozi Potli":       "https://upload.wikimedia.org/wikipedia/commons/b/bf/Zardozi_work.jpg",
  // Indian handicraft sector — jute & natural fiber products
  "Jute Pouch":          "https://upload.wikimedia.org/wikipedia/commons/1/13/Handicraft_sector_in_india-Smitam.jpg",
  // Khadi handloom fabric — village industry cloth
  "Khadi Bottle Cover":  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Khadi_cloth_from_India.jpg/320px-Khadi_cloth_from_India.jpg",
  // Dhokra lost-wax metal casting — tribal craft
  "Dhokra Bracelet":     "https://upload.wikimedia.org/wikipedia/commons/5/56/Dhokra_item_Raodeo.jpg",
  // Terracotta clay craft — traditional Indian earthen art
  "Terracotta Earring":  "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Terracotta_craft_India.jpg/320px-Terracotta_craft_India.jpg",
};

// ── Warm fallback tints per item ─────────────────────────────
const ITEM_BG = {
  "Banana Fiber Bag":   "#F5E6D0",
  "Warli Keychain":     "#D6EBE7",
  "Madhubani Wallet":   "#F0DFC8",
  "Zardozi Potli":      "#F5D5C8",
  "Jute Pouch":         "#E8D5B8",
  "Khadi Bottle Cover": "#D8E8E0",
  "Dhokra Bracelet":    "#EDE0D0",
  "Terracotta Earring": "#F0D8D0",
};

// ── Diamond divider ──────────────────────────────────────────
function ArtisanDivider() {
  return (
    <div className="artisan-divider">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M6 0L12 6L6 12L0 6Z" fill="#C9942B" opacity="0.7" />
      </svg>
    </div>
  );
}

export default function QuickBill({ showToast }) {
  const [item, setItem] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState([]);

  const handleSave = async () => {
    if (!item) return showToast("⚠️ Select item", "error");
    if (!color) return showToast("⚠️ Select color", "error");
    if (!price || price <= 0) return showToast("⚠️ Enter valid price", "error");

    setLoading(true);
    try {
      const newSale = await createSale({
        item,
        color,
        price: Number(price),
      });

      showToast(`+₹${Number(price).toLocaleString("en-IN")} added ✅`);

      setRecent((prev) => [newSale, ...prev.slice(0, 4)]);

      setItem("");
      setColor("");
      setPrice("");
    } catch (err) {
      showToast("❌ " + err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteSale(id);
      setRecent((prev) => prev.filter((s) => s._id !== id));
    } catch {
      showToast("❌ Delete failed", "error");
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="qb-header">
        <div className="qb-title">Hasta-Kala</div>
        <div className="qb-tagline">हस्तकला — Your craft, your data</div>
      </div>

      <div className="quickbill-form">

        {/* ── ITEM: Rectangular e-commerce style photo cards ── */}
        <div className="form-group">
          <label>Choose Product</label>
          <div className="product-card-row">
            {ITEMS.map((i) => (
              <button
                key={i}
                className={`product-card ${item === i ? "selected" : ""}`}
                onClick={() => setItem(i)}
                aria-pressed={item === i}
                aria-label={i}
                type="button"
              >
                <div className="product-img-wrap">
                  <img
                    src={ITEM_PHOTOS[i]}
                    alt={i}
                    className="product-img"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div
                    className="product-img-fallback"
                    style={{ background: ITEM_BG[i] || "#F0E6CC", display: "none" }}
                  >
                    {i.charAt(0)}
                  </div>
                </div>
                <span className="product-name">{i}</span>
              </button>
            ))}
          </div>
        </div>

        <ArtisanDivider />

        {/* ── COLOR: Swatch circles ── */}
        <div className="form-group">
          <label>Color</label>
          <div className="color-swatch-row">
            {COLORS.map((c) => (
              <div
                key={c.name}
                className={`color-swatch-wrap ${color === c.name ? "selected" : ""}`}
                onClick={() => setColor(c.name)}
                role="radio"
                aria-checked={color === c.name}
                aria-label={c.name}
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setColor(c.name)}
              >
                <div
                  className="color-swatch"
                  style={{ background: c.hex }}
                />
              </div>
            ))}
          </div>
          {color && (
            <div className="color-selected-label">{color}</div>
          )}
        </div>

        <ArtisanDivider />

        {/* ── PRICE ── */}
        <div className="form-group">
          <label>Price</label>
          <div className="price-input">
            <span className="rupee">₹</span>
            <input
              type="number"
              min="1"
              placeholder="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
        </div>

        {/* ── SAVE BUTTON ── */}
        <button className="save-btn" onClick={handleSave} disabled={loading}>
          {loading ? "Saving…" : "Record Sale"}
        </button>
      </div>

      {/* ── RECENT SALES ── */}
      {recent.length > 0 && (
        <div className="recent-sales">
          <div className="section-heading">Just Added</div>

          {recent.map((s) => {
            const c = COLORS.find((x) => x.name === s.color);

            return (
              <div key={s._id} className="sale-pill">

                <div className="sale-pill-left">
                  <div className="sale-pill-photo-wrap">
                    <img
                      src={ITEM_PHOTOS[s.item]}
                      alt={s.item}
                      className="sale-pill-photo"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                    <div
                      className="sale-pill-photo-fb"
                      style={{ background: ITEM_BG[s.item] || "#F0E6CC", display: "none" }}
                    >
                      {s.item ? s.item.charAt(0) : "?"}
                    </div>
                  </div>
                  <div className="sale-pill-info">
                    <div className="sale-pill-item">{s.item}</div>
                    <div className="sale-pill-color">
                      {s.color}
                      {c && (
                        <span
                          className="color-preview"
                          style={{ background: c.hex }}
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="sale-pill-right">
                  <div className="sale-pill-price">₹{s.price}</div>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(s._id)}
                    title="Delete sale"
                  >
                    🗑
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}