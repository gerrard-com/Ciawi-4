import React, { useEffect, useMemo, useRef, useState } from 'react';

export const BlurText = ({ text, delayStep = 55, className = '' }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = useMemo(() => String(text).split(' '), [text]);

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            opacity: visible ? 1 : 0,
            filter: visible ? 'blur(0px)' : 'blur(10px)',
            transform: visible ? 'translateY(0px)' : 'translateY(10px)',
            transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delayStep}ms, filter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delayStep}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delayStep}ms`
          }}
          className="inline-block will-change-transform"
        >
          {word}
        </span>
      ))}
    </span>
  );
};

export const CountUp = ({ target, duration = 900 }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let rafId;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value < 10 ? `0${value}` : value}
    </span>
  );
};

export const Magnet = ({ children, strength = 0.22, className = '' }) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0
          ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 0.12s ease-out'
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================================================
