import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const ORGANIC_SHAPES = [
  '62% 38% 46% 54% / 58% 45% 55% 42%',
  '48% 52% 62% 38% / 44% 58% 42% 56%',
  '56% 44% 39% 61% / 52% 48% 52% 48%',
  '44% 56% 54% 46% / 60% 42% 58% 40%'
];

export const SoftSpotlightItem = ({ member, index, onSelect }) => {
  const ref = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const initials = useMemo(() => {
    const parts = member.nama.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }, [member.nama]);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(member)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(member);
        }
      }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative py-7 px-3 sm:px-4 border-b border-[#DBE7F8] cursor-pointer group focus:outline-none overflow-hidden transition-colors"
    >
      {/* Sapuan cahaya biru muda lembut mengikuti kursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(199, 223, 255, 0.55), rgba(230, 240, 255, 0.22) 55%, transparent 80%)`
        }}
      />

      <div className="relative z-10 flex items-start gap-4 sm:gap-5">
        {/* Nomor Urut Editorial & Avatar Organik */}
        <div className="flex items-center gap-3 shrink-0 pt-0.5">
          <span className="text-xs font-bold text-[#135BEC] tabular-nums w-5">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div
            style={{ borderRadius: ORGANIC_SHAPES[index % ORGANIC_SHAPES.length] }}
            className="w-12 h-12 bg-[#E6F0FF] text-[#0B3B99] flex items-center justify-center font-bold text-sm tracking-[-0.02em] transition-transform duration-500 group-hover:scale-105"
          >
            {initials}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-[#135BEC] tabular-nums tracking-wide">
              NIS {member.nis}
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#135BEC] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
          </div>

          <h3 className="text-base sm:text-lg font-bold tracking-[-0.02em] text-[#091B3A] group-hover:text-[#135BEC] transition-colors mt-0.5 leading-snug">
            {member.nama}
          </h3>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#4B6284] mt-1">
            <span className="font-medium text-[#091B3A]">{member.rombel}</span>
            <span>&middot;</span>
            <span>{member.jurusan}</span>
            <span>&middot;</span>
            <span>Tingkat {member.tingkat}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
