import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, UserCheck, Users } from 'lucide-react';
import { BlurText, Magnet } from './Effects.jsx';

const AdvisorPhoto = ({ src, alt, position }) => (
  <div className="relative w-full h-full flex items-end justify-center">
    <div
      aria-hidden="true"
      className="absolute left-1/2 top-[12%] -translate-x-1/2 w-[82%] h-[76%] rounded-[48%_52%_42%_58%] bg-[#E6F0FF]"
    />
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: position }}
      className="relative w-[285px] sm:w-[340px] h-[375px] sm:h-[440px] object-cover rounded-[46%_46%_1.5rem_1.5rem] shadow-[0_20px_50px_-28px_rgba(9,27,58,0.42)]"
    />
  </div>
);

// ============================================================================
// 3. LIQUID WAVE CANVAS (HTML5 CANVAS BIRU PUTIH MODERN INTERAKTIF)
// ============================================================================
export const LiquidWaveCanvas = ({ intensity = 'halus' }) => {
  const canvasRef = useRef(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = {
      x: width * 0.7,
      y: height * 0.35,
      tx: width * 0.7,
      ty: height * 0.35,
      vy: 0
    };

    const ripples = [];

    const onMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      const dx = cx - pointer.tx;
      const dy = cy - pointer.ty;
      pointer.vy = Math.max(-34, Math.min(34, dy));
      pointer.tx = cx;
      pointer.ty = cy;

      if (Math.hypot(dx, dy) > 30) {
        if (ripples.length > 5) ripples.shift();
        ripples.push({
          x: cx,
          y: cy,
          r: 14,
          alpha: intensityRef.current === 'kuat' ? 0.24 : 0.14
        });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });

    const layers = [
      { baseY: 0.2, amp: 38, freq: 0.0012, speed: 0.00036, phase: 0.4, fill: 'rgba(230, 240, 255, 0.55)' },
      { baseY: 0.4, amp: 48, freq: 0.0011, speed: 0.0003, phase: 1.9, fill: 'rgba(246, 250, 255, 0.75)' },
      { baseY: 0.62, amp: 44, freq: 0.0014, speed: 0.0004, phase: 3.3, fill: 'rgba(199, 223, 255, 0.26)' },
      { baseY: 0.82, amp: 36, freq: 0.00125, speed: 0.00032, phase: 5.1, fill: 'rgba(255, 255, 255, 0.82)' }
    ];

    let t = 0;

    const draw = () => {
      t += 16;
      const mult = intensityRef.current === 'kuat' ? 1.5 : 1;

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;
      pointer.vy *= 0.92;

      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, '#FFFFFF');
      bg.addColorStop(0.55, '#F6FAFF');
      bg.addColorStop(1, '#EEF5FF');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Sapuan biru es lembut mengikuti kursor
      const wash = ctx.createRadialGradient(pointer.x, pointer.y, 10, pointer.x, pointer.y, 380 * mult);
      wash.addColorStop(0, 'rgba(199, 223, 255, 0.48)');
      wash.addColorStop(0.55, 'rgba(230, 240, 255, 0.2)');
      wash.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      const mousePull = (pointer.y / Math.max(height, 1) - 0.5) * 30 * mult;

      layers.forEach((layer, idx) => {
        ctx.beginPath();
        const startY = height * layer.baseY;
        ctx.moveTo(0, height);
        ctx.lineTo(0, startY);

        const step = Math.max(24, Math.floor(width / 44));
        for (let x = 0; x <= width + step; x += step) {
          const w1 = Math.sin(x * layer.freq + t * layer.speed + layer.phase) * layer.amp * mult;
          const w2 = Math.cos(x * layer.freq * 0.62 - t * layer.speed * 0.7 + idx) * (layer.amp * 0.38);
          const near = Math.exp(-Math.pow((x - pointer.x) / 340, 2));
          const pull = near * (mousePull + pointer.vy * 0.8) * (idx % 2 === 0 ? 0.75 : -0.5);
          ctx.lineTo(x, startY + w1 + w2 + pull);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.fill;
        ctx.fill();
      });

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.2;
        rp.alpha *= 0.962;
        if (rp.alpha < 0.008) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(19, 91, 236, ${rp.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

// ============================================================================
// 4. FRAMELESS ADVISOR STAGE (2-PHOTO HOVER TRANSITION + LIQUID DISTORTION)
// ============================================================================
export const FramelessAdvisorStage = ({
  advisor,
  rippleMode,
  onOpenProfile
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const turbRef = useRef(null);
  const dispRef = useRef(null);
  const currentScaleRef = useRef(0);
  const targetScaleRef = useRef(0);
  const hoverRef = useRef(false);
  const modeRef = useRef(rippleMode);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    hoverRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    modeRef.current = rippleMode;
  }, [rippleMode]);

  useEffect(() => {
    let rafId;
    let phase = 0;

    const tick = () => {
      phase += 0.032;
      const mult = modeRef.current === 'kuat' ? 1.85 : 1;
      const hoverSustained = hoverRef.current ? 16 * mult : 0;
      const desired = Math.max(targetScaleRef.current, hoverSustained);

      currentScaleRef.current += (desired - currentScaleRef.current) * 0.12;
      targetScaleRef.current *= 0.89;

      if (turbRef.current && dispRef.current) {
        const px = pointerOffsetRef.current.x * 0.004;
        const py = pointerOffsetRef.current.y * 0.004;
        const bfX = Math.max(0.005, 0.014 + Math.sin(phase) * 0.0035 + px);
        const bfY = Math.max(0.005, 0.022 + Math.cos(phase * 0.85) * 0.004 + py);
        turbRef.current.setAttribute('baseFrequency', `${bfX.toFixed(4)} ${bfY.toFixed(4)}`);
        dispRef.current.setAttribute('scale', currentScaleRef.current.toFixed(2));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const triggerLiquidMorph = useCallback((power = 54) => {
    const mult = modeRef.current === 'kuat' ? 1.75 : 1;
    targetScaleRef.current = Math.min(95, power * mult);
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    triggerLiquidMorph(58);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    pointerOffsetRef.current = { x: 0, y: 0 };
    triggerLiquidMorph(46);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    pointerOffsetRef.current = { x: nx, y: ny };
    if (hoverRef.current) {
      const mult = modeRef.current === 'kuat' ? 1.65 : 1;
      targetScaleRef.current = Math.max(targetScaleRef.current, 24 * mult);
    }
  };

  const handleToggleTouch = () => {
    setIsHovered((prev) => !prev);
    triggerLiquidMorph(58);
  };

  return (
    <section id="pembimbing" className="scroll-mt-14 py-24 sm:py-32 px-6 sm:px-10 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Filter SVG Liquid Distortion untuk Transisi 2 Foto */}
        <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <filter id="elvia-liquid-transition" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0.014 0.022"
                numOctaves="2"
                seed="14"
                result="noise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Kolom Kiri: Panggung Cutout Khusus Bu Elvia Roza, S.Pd. (Transisi 2 Foto Hover) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div
              role="button"
              tabIndex={0}
              aria-label="Foto Ibu Elvia Roza, S.Pd. — arahkan kursor untuk melihat foto lainnya"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={handleMouseMove}
              onClick={handleToggleTouch}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggleTouch();
                }
              }}
              className="relative w-full max-w-[480px] h-[400px] sm:h-[470px] flex items-center justify-center cursor-pointer focus:outline-none group"
            >
              {/* Angka Latar Halus Penanda Foto 01 / 02 */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 font-bold tracking-[-0.05em] text-[110px] sm:text-[148px] leading-none text-[#135BEC]/[0.06] tabular-nums select-none transition-transform duration-500"
              >
                {isHovered ? '02' : '01'}
              </span>

              {/* Kontainer Berfilter Liquid Distortion dengan 2 Lapisan Foto */}
              <div
                style={{
                  filter: 'url(#elvia-liquid-transition)',
                  transform: `scale(${isHovered ? 1.03 : 1})`,
                  transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)'
                }}
                className="relative w-[330px] sm:w-[410px] h-[385px] sm:h-[455px] will-change-transform"
              >
                {/* Foto 1: Pose Formal Pembimbing */}
                <div
                  style={{
                    opacity: isHovered ? 0 : 1,
                    transform: `scale(${isHovered ? 1.05 : 1})`,
                    transition: 'opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                  className="absolute inset-0 w-full h-full"
                >
                  <AdvisorPhoto
                    src="/images/elvia-roza-portrait.jpeg"
                    alt="Ibu Elvia Roza mengenakan kerudung merah muda"
                    position="50% 55%"
                  />
                </div>

                {/* Foto kedua muncul saat foto diarahkan kursor atau diketuk. */}
                <div
                  style={{
                    opacity: isHovered ? 1 : 0,
                    transform: `scale(${isHovered ? 1 : 0.95})`,
                    transition: 'opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                  className="absolute inset-0 w-full h-full"
                >
                  <AdvisorPhoto
                    src="/images/elvia-roza-full.jpeg"
                    alt="Ibu Elvia Roza berdiri di lingkungan sekolah"
                    position="50% 60%"
                  />
                </div>
              </div>
            </div>

            <div className="w-full max-w-[440px] pt-3 border-t border-[#DBE7F8] flex items-center justify-between text-xs text-[#4B6284]">
              <span>Arahkan kursor ke foto untuk melihat pose kedua</span>
              <span className="font-semibold text-[#135BEC] tabular-nums">
                {isHovered ? 'Foto 02 · Aktif' : 'Foto 01 · Formal'}
              </span>
            </div>
          </div>

          {/* Kolom Kanan: Narasi Editorial Khusus Pembimbing Siswa */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#135BEC]">
                {advisor.peran}
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.98] text-[#091B3A]">
                <BlurText text={advisor.nama} delayStep={55} />
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#135BEC] pt-1">
                {advisor.bidang}
              </p>
            </div>

            <blockquote className="text-lg sm:text-xl font-medium text-[#091B3A] leading-relaxed border-l-2 border-[#135BEC] pl-5">
              “{advisor.kutipan}”
            </blockquote>

            <p className="text-sm sm:text-base text-[#4B6284] leading-relaxed">
              {advisor.biografi}
            </p>

            <div className="pt-4 border-t border-[#DBE7F8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-[#4B6284] space-y-1">
                <p className="font-semibold text-[#091B3A]">Jadwal Kumpul Rayon</p>
                <p>Setiap Hari Jumat · Pukul 16.00 – 17.00 WIB</p>
              </div>

              <Magnet strength={0.2}>
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#135BEC] hover:text-[#0B3B99] border-b border-[#135BEC] pb-0.5 transition-colors"
                >
                  <span>Lihat Profil Lengkap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
