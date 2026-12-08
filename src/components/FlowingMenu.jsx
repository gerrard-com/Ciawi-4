import React, { useState } from 'react';
import { ChevronDown, MapPin, UserCheck, Users } from 'lucide-react';

export const FlowingMenu = ({ items }) => {
  const [openId, setOpenId] = useState(items[0]?.id || null);
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="border-t border-[#DBE7F8]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const isHovered = hoveredId === item.id;

        return (
          <div
            key={item.id}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="relative border-b border-[#DBE7F8] overflow-hidden"
          >
            {/* Pita teks kinetik biru cobalt (#135BEC) & putih saat hover */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-[82px] sm:h-[92px] bg-[#135BEC] text-white flex items-center overflow-hidden transition-all duration-300 ${
                isHovered && !isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
              }`}
            >
              <div className="flex whitespace-nowrap animate-[flowingMarquee_18s_linear_infinite] font-semibold tracking-[-0.02em] text-lg sm:text-2xl">
                <span className="mx-8">{item.marquee}</span>
                <span className="mx-8">{item.marquee}</span>
                <span className="mx-8">{item.marquee}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="relative z-10 w-full text-left py-6 sm:py-7 px-2 sm:px-4 flex flex-col md:flex-row md:items-center justify-between gap-3 focus:outline-none"
            >
              <div className="flex items-baseline gap-4 sm:gap-7">
                <span className="text-sm sm:text-base font-semibold text-[#135BEC] tabular-nums">
                  {item.nomor}
                </span>
                <h3 className="text-xl sm:text-3xl font-bold tracking-[-0.03em] text-[#091B3A]">
                  {item.judul}
                </h3>
              </div>

              <div className="flex items-center gap-6 pl-8 md:pl-0 text-xs sm:text-sm text-[#4B6284]">
                <span>{item.tanggal}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#135BEC] transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {/* Laporan Ringkas Kegiatan Tanpa Kotak Berat */}
            {isOpen && (
              <div className="px-2 sm:px-4 pb-8 pt-2">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                  <div className="lg:col-span-4 space-y-2 text-xs sm:text-sm text-[#4B6284]">
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#135BEC] shrink-0" />
                      <span>{item.lokasi}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-[#135BEC] shrink-0" />
                      <span>Koordinator: {item.koordinator}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-[#135BEC] shrink-0" />
                      <span>{item.peserta}</span>
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-sm sm:text-base text-[#091B3A] leading-relaxed">
                      {item.catatan}
                    </p>
                  </div>
                </div>

                {item.galeri && (
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {item.galeri.map((foto) => (
                      <img
                        key={foto.src}
                        src={foto.src}
                        alt={foto.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[4/3] object-contain rounded-2xl bg-[#F6FAFF]"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
