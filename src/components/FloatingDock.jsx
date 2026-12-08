import React, { useState } from 'react';

export const FloatingDock = ({ items }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const getScale = (idx) => {
    if (hoveredIdx === null) return 1;
    const d = Math.abs(hoveredIdx - idx);
    if (d === 0) return 1.16;
    if (d === 1) return 1.06;
    return 1;
  };

  return (
    <nav
      aria-label="Navigasi Cepat"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-white/85 backdrop-blur-xl border border-[#DBE7F8]/80 shadow-[0_14px_38px_-12px_rgba(19,91,236,0.18)] flex items-center gap-2 sm:gap-3"
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        const active = hoveredIdx === idx;
        return (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{
              transform: `scale(${getScale(idx)}) translateY(${active ? '-3px' : '0px'})`,
              transition: 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
            className="px-3 py-2 rounded-full text-xs font-medium text-[#091B3A] hover:text-[#135BEC] flex items-center gap-1.5 transition-colors"
          >
            <Icon className="w-4 h-4 text-[#135BEC]" />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
