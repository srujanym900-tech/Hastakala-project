// src/components/Dashboard.js
import React, { useEffect, useState, useRef } from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { getBestSellers, getStockAlerts, getTodayRevenue } from "../services/api";
import "./Dashboard.css";

ChartJS.register(ArcElement, Tooltip, Legend);

// Artisan palette for chart slices — saffron, terracotta, teal, gold, warm earth
const CHART_COLORS = [
  "#E8821A", "#C1432A", "#1A6B5E", "#C9942B",
  "#8B4A2E", "#2A7A4C", "#D4824A", "#5B7B7A",
  "#A0522D", "#4A7B6B",
];

// Authentic Wikimedia Commons images — real Indian handicrafts
const ITEM_PHOTOS = {
  "Banana Fiber Bag":   "https://upload.wikimedia.org/wikipedia/commons/a/aa/Banana_Fiber_Woven_Baskets_and_Handcrafted_Bag.jpg",
  "Warli Keychain":     "https://upload.wikimedia.org/wikipedia/commons/a/a3/Warli_painting.jpg",
  "Madhubani Wallet":   "https://upload.wikimedia.org/wikipedia/commons/8/8b/Madhubani_Painting.jpg",
  "Zardozi Potli":      "https://upload.wikimedia.org/wikipedia/commons/b/bf/Zardozi_work.jpg",
  "Jute Pouch":         "https://upload.wikimedia.org/wikipedia/commons/1/13/Handicraft_sector_in_india-Smitam.jpg",
  "Khadi Bottle Cover": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Khadi_cloth_from_India.jpg/320px-Khadi_cloth_from_India.jpg",
  "Dhokra Bracelet":    "https://upload.wikimedia.org/wikipedia/commons/5/56/Dhokra_item_Raodeo.jpg",
  "Terracotta Earring": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Terracotta_craft_India.jpg/320px-Terracotta_craft_India.jpg",
};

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

// Medal emoji for top 3
const MEDALS = ["🥇", "🥈", "🥉"];
const MEDAL_CLASSES = ["medal-gold", "medal-silver", "medal-bronze"];

// ── Animated counter hook ────────────────────────────────────
function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0);
  const rafRef = useRef();

  useEffect(() => {
    const start = performance.now();
    const from = 0;
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out
      const ease = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(from + (target - from) * ease));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return value;
}

export default function Dashboard({ showToast }) {
  const [rawData, setRawData] = useState([]);
  const [stockAlerts, setStockAlerts] = useState([]);
  const [todayRev, setTodayRev] = useState({ total: 0, count: 0 });
  const [loading, setLoading] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const chartRef = useRef(null);

  const animatedRevenue = useCountUp(todayRev.total);
  const animatedCount = useCountUp(todayRev.count, 600);

  useEffect(() => {
    (async () => {
      try {
        const [data, alerts, revenue] = await Promise.all([
          getBestSellers(),
          getStockAlerts(),
          getTodayRevenue(),
        ]);
        setRawData(data);
        setStockAlerts(alerts);
        setTodayRev(revenue);
      } catch (err) {
        showToast && showToast("❌ " + err.message, "error");
      } finally {
        setLoading(false);
      }
    })();
  }, [showToast]);

  if (loading) {
    return (
      <div>
        <h1 className="page-title"><span>📊</span> Dashboard</h1>
        <div className="loading-spinner">Loading data…</div>
      </div>
    );
  }

  // Prepare chart data from best sellers (color-based)
  const chartSales = rawData.map(d => ({
    color: d._id.color,
    count: d.totalSales,
    revenue: d.totalRevenue
  }));
  const labels = chartSales.map(s => s.color);
  const counts = chartSales.map(s => s.count);

  const chartData = {
    labels,
    datasets: [
      {
        data: counts,
        backgroundColor: CHART_COLORS.slice(0, labels.length),
        borderColor: "#FDF6E3",
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const chartOptions = {
    cutout: "65%",
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.raw} sold`,
        },
        backgroundColor: "#FFFBF2",
        titleColor: "#2C1A0E",
        bodyColor: "#5C3D24",
        borderColor: "#E8D9B8",
        borderWidth: 1,
      },
    },
    onHover: (event, elements) => {
      if (elements.length > 0) {
        setHoveredIdx(elements[0].index);
      } else {
        setHoveredIdx(null);
      }
    },
  };

  // Match hovered chart segment to best-seller row
  const hoveredColor = hoveredIdx !== null ? labels[hoveredIdx] : null;

  const handleBestSellerHover = (idx) => {
    setHoveredIdx(null); // reset chart hover when moving to list
    // Highlight chart segment programmatically
    const chart = chartRef.current;
    if (chart) {
      const colorName = rawData[idx]?._id?.color;
      const chartIdx = labels.indexOf(colorName);
      if (chartIdx >= 0) {
        chart.setActiveElements([{ datasetIndex: 0, index: chartIdx }]);
        chart.update();
      }
    }
  };

  const handleBestSellerLeave = () => {
    const chart = chartRef.current;
    if (chart) {
      chart.setActiveElements([]);
      chart.update();
    }
  };

  const handleItemClick = (d) => {
    setSelectedItem(selectedItem?._id?.item === d._id.item && selectedItem?._id?.color === d._id.color ? null : d);
  };

  const noData = rawData.length === 0;

  return (
    <div>
      <h1 className="page-title"><span>📊</span> Dashboard</h1>

      {/* ── Today's Revenue Counter ── */}
      <div className="today-revenue-bar">
        <div className="trb-left">
          <span className="trb-icon">💰</span>
          <div>
            <div className="trb-amount">₹{animatedRevenue.toLocaleString("en-IN")}</div>
            <div className="trb-label">Today's Revenue</div>
          </div>
        </div>
        <div className="trb-count">
          <span className="trb-count-num">{animatedCount}</span>
          <span className="trb-count-label">sales</span>
        </div>
      </div>

      {noData ? (
        /* ── Empty State ── */
        <div className="dash-empty">
          <div className="dash-empty-icon">🏺</div>
          <p className="dash-empty-title">No sales yet</p>
          <p className="dash-empty-sub">Start billing to see your insights here</p>
        </div>
      ) : (
        <>
          {/* ── Split Layout ── */}
          <div className="dash-split">
            {/* LEFT: Best Sellers */}
            <div className="dash-left">
              <div className="card best-sellers-card">
                <h3 className="section-title">🔥 Top Sellers</h3>
                {rawData.map((d, i) => (
                  <div
                    key={i}
                    className={`best-seller-row ${i === 0 ? "top-item" : ""} ${hoveredColor === d._id.color ? "chart-highlight" : ""}`}
                    onMouseEnter={() => handleBestSellerHover(i)}
                    onMouseLeave={handleBestSellerLeave}
                    onClick={() => handleItemClick(d)}
                  >
                    <span className={`rank-badge ${MEDAL_CLASSES[i] || ""}`}>
                      {MEDALS[i] || `#${i + 1}`}
                    </span>
                    <div
                      className="bs-mini-photo"
                      style={{
                        backgroundImage: `url("${ITEM_PHOTOS[d._id.item]}")`,
                        backgroundColor: ITEM_BG[d._id.item] || "#F0E6CC",
                      }}
                    />
                    <div className="bs-info">
                      <span className="bs-name">
                        {i === 0 && <span className="fire-label">🔥 Best</span>}
                        {d._id.item}
                        <span className="bs-color-badge">{d._id.color}</span>
                      </span>
                      <span className="bs-meta">{d.totalSales} sold · ₹{d.totalRevenue}</span>
                    </div>
                    <span className="bs-chevron">›</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Chart + Summary */}
            <div className="dash-right">
              <div className="card chart-card">
                <div className="chart-card-header">
                  <span className="chart-card-title">🎨 By Color</span>
                </div>
                <div className="chart-wrapper">
                  <Doughnut ref={chartRef} data={chartData} options={chartOptions} />
                  {counts.length > 0 && (
                    <div className="chart-center-label">
                      <div className="total-num">{counts.reduce((a, b) => a + b, 0)}</div>
                      <div className="total-txt">Total</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── Detail Panel (on item click) ── */}
          {selectedItem && (
            <div className="detail-panel card">
              <div className="detail-header">
                <span className="detail-item">{selectedItem._id.item}</span>
                <span className="bs-color-badge">{selectedItem._id.color}</span>
                <button className="detail-close" onClick={() => setSelectedItem(null)}>✕</button>
              </div>
              <div className="detail-stats">
                <div className="detail-stat">
                  <div className="detail-stat-val">{selectedItem.totalSales}</div>
                  <div className="detail-stat-label">Units Sold</div>
                </div>
                <div className="detail-stat">
                  <div className="detail-stat-val">₹{selectedItem.totalRevenue}</div>
                  <div className="detail-stat-label">Revenue</div>
                </div>
                <div className="detail-stat">
                  <div className="detail-stat-val">₹{selectedItem.totalSales > 0 ? Math.round(selectedItem.totalRevenue / selectedItem.totalSales) : 0}</div>
                  <div className="detail-stat-label">Avg Price</div>
                </div>
              </div>
            </div>
          )}

          {/* ── Stock Alerts ── */}
          {stockAlerts.length > 0 && (
            <div className="card stock-alert-card">
              <h3 className="section-title">⚠️ Stock Alert</h3>
              {stockAlerts.map((a, i) => {
                const isLow = a.remaining <= 2;
                const pct = Math.min((a.remaining / 5) * 100, 100);
                return (
                  <div key={i} className="stock-alert-row">
                    <div
                      className="stock-mini-photo"
                      style={{
                        backgroundImage: `url("${ITEM_PHOTOS[a.item]}")`,
                        backgroundColor: ITEM_BG[a.item] || "#F0E6CC",
                      }}
                    />
                    <div className="stock-alert-info">
                      <span className="stock-item-name">{a.color} {a.item}</span>
                      <div className="stock-progress-wrap">
                        <div
                          className={`stock-progress-bar ${isLow ? "low" : "ok"}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      {isLow && (
                        <div className="stock-warning-text">Time to make more! 🏺</div>
                      )}
                      <div className="stock-item-meta">Only {a.remaining} left</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}