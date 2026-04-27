"use client";

import { useState, useEffect } from "react";

const messages = [
  "Free Shipping on Orders over 299 zł · Easy Returns",
  "New Arrivals Every Week · Shop the Latest Drops",
  "Thousands of Independent Sellers · One Place to Discover Them",
  "Carbon-Neutral Shipping Available at Checkout",
];

export function AnnouncementBar() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % messages.length);
        setVisible(true);
      }, 300);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-charcoal text-white text-center h-9 flex items-center justify-center overflow-hidden">
      <p
        className="text-[11px] font-medium tracking-wide transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {messages[current]}
      </p>
    </div>
  );
}
