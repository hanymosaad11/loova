import React from "react";
import "./size-chart.css";

export default function SizeChart({ onClose }) {
  return (
    <section className="size-chart-overlay">
      <div className="size-chart">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <img src="/img/size.jpg" alt="Size chart" />
      </div>
    </section>
  );
}
