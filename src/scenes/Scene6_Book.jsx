import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

// ─── DATA ────────────────────────────────────────────────────────────
const MEMORIES = [
  { id: 0, src: '/photo1.jpg', caption: 'chimpiri juttu 🐒' },
  { id: 1, src: '/photo2.jpg', caption: 'pink like a girl 🩷' },
  { id: 2, src: '/photo5.jpg', caption: 'katalu baane unnayi 🕶️' },
  { id: 3, src: '/photo3.jpg', caption: 'paduko pora 😴' },
  { id: 4, src: '/photo4.jpg', caption: 'bokkale 💀' },
];
const TOTAL_CARDS = MEMORIES.length + 1; // +1 finale

// ─── CARD ────────────────────────────────────────────────────────────
const Card = ({ memory, offset, isActive, onClick }) => {
  const abs = Math.abs(offset);
  if (abs > 1.8) return null;

  const sign  = offset > 0 ? 1 : -1;
  // Use canvas width (max 430px) not viewport
  const canvasW = typeof window !== 'undefined' ? Math.min(window.innerWidth, 430) : 390;
  const xStep = canvasW * 0.75;

  const x     = sign * Math.min(abs, 1) * xStep;
  const z     = -abs * 120;
  const rotY  = -sign * Math.min(abs, 1) * 38;
  const scale = isActive ? 1 : 0.76;
  const opac  = isActive ? 1 : 0.42;
  const blur  = isActive ? 0 : 2.5;

  return (
    <motion.div
      animate={{ x, z, rotateY: rotY, scale, opacity: opac }}
      transition={{ type: 'spring', damping: 26, stiffness: 110, mass: 0.8 }}
      style={{
        position: 'absolute',
        zIndex: isActive ? 10 : 5,
        filter: blur > 0 ? `blur(${blur}px)` : 'none',
        cursor: isActive ? 'pointer' : 'default',
        transformStyle: 'preserve-3d',
      }}
      onClick={isActive ? onClick : undefined}
    >
      {/* ── CARD SHELL ── */}
      <div
        style={{
          width: 'min(75vw, 300px)',
          height: 'min(100vw, 400px)',
          borderRadius: '24px',
          overflow: 'hidden',
          position: 'relative',
          background: 'linear-gradient(160deg, rgba(18,10,40,0.97) 0%, rgba(6,4,18,0.99) 100%)',
          border: isActive
            ? '1px solid rgba(212,175,55,0.45)'
            : '1px solid rgba(255,255,255,0.06)',
          boxShadow: isActive
            ? '0 32px 80px rgba(0,0,0,0.75), 0 0 60px rgba(124,58,237,0.1)'
            : '0 12px 32px rgba(0,0,0,0.55)',
        }}
      >
        {/* Photo */}
        <img
          src={memory.src}
          alt={memory.caption}
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            width: '100%',
            height: '84%',
            objectFit: 'cover',
            display: 'block',
          }}
          draggable={false}
        />

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.05) 40%, rgba(4,2,16,0.95) 100%)',
        }} />

        {/* Caption */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 22px', zIndex: 2 }}>
          <p style={{
            fontFamily: 'Georgia, serif',
            fontSize: '15px',
            color: isActive ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.4)',
            textAlign: 'center',
            fontStyle: 'italic',
            lineHeight: 1.4,
            margin: 0,
            letterSpacing: '0.01em',
          }}>
            {memory.caption}
          </p>
        </div>

        {/* Animated gradient border on active card */}
        {isActive && (
          <motion.div
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            style={{
              position: 'absolute', inset: '-1px', borderRadius: '25px', zIndex: 0,
              background: 'linear-gradient(135deg, rgba(212,175,55,0.7), rgba(124,58,237,0.5), rgba(6,182,212,0.5), rgba(212,175,55,0.7))',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
              padding: '1px',
            }}
          />
        )}

        {/* Tap hint */}
        {isActive && (
          <div style={{
            position: 'absolute', top: '14px', right: '14px', zIndex: 4,
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px',
            padding: '4px 10px', fontSize: '10px', color: 'rgba(255,255,255,0.4)',
            letterSpacing: '0.12em', fontFamily: 'Inter, sans-serif',
          }}>
            tap to expand
          </div>
        )}
      </div>

      {/* Reflection */}
      {isActive && (
        <div style={{
          width: '100%', height: '60px', marginTop: '3px',
          transform: 'scaleY(-1)',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.05), transparent)',
          borderRadius: '0 0 24px 24px', filter: 'blur(3px)', opacity: 0.35,
        }} />
      )}
    </motion.div>
  );
};

// ─── FINALE CARD ─────────────────────────────────────────────────────
const FinaleCard = ({ offset, isActive }) => {
  const abs = Math.abs(offset);
  if (abs > 1.8) return null;
  const sign  = offset > 0 ? 1 : -1;
  const canvasW = typeof window !== 'undefined' ? Math.min(window.innerWidth, 430) : 390;
  const xStep = canvasW * 0.75;

  return (
    <motion.div
      animate={{
        x: sign * Math.min(abs, 1) * xStep,
        z: -abs * 120,
        rotateY: -sign * Math.min(abs, 1) * 38,
        scale: isActive ? 1 : 0.76,
        opacity: isActive ? 1 : 0.42,
      }}
      transition={{ type: 'spring', damping: 26, stiffness: 110 }}
      style={{ position: 'absolute', zIndex: isActive ? 10 : 5, transformStyle: 'preserve-3d' }}
    >
      <div style={{
        width: 'min(75vw, 300px)',
        height: 'min(100vw, 400px)',
        borderRadius: '24px',
        position: 'relative',
        overflow: 'hidden',
        border: isActive ? '1px solid rgba(212,175,55,0.45)' : '1px solid rgba(255,255,255,0.06)',
        boxShadow: isActive ? '0 32px 80px rgba(0,0,0,0.75), 0 0 60px rgba(212,175,55,0.12)' : '0 12px 32px rgba(0,0,0,0.55)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(160deg, #0c0520, #040214)',
        padding: '40px 28px', textAlign: 'center', gap: '12px',
      }}>
        {/* Rotating conic BG */}
        <div style={{
          position: 'absolute', inset: '-60%',
          background: 'conic-gradient(from 0deg, rgba(212,175,55,0.06), rgba(124,58,237,0.08), rgba(6,182,212,0.05), rgba(236,72,153,0.06), rgba(212,175,55,0.06))',
          animation: 'rotate360 18s linear infinite',
        }} />

        {/* Inner border */}
        <div style={{ position: 'absolute', inset: '16px', border: '1px solid rgba(212,175,55,0.18)', borderRadius: '14px' }} />

        <span style={{ fontSize: '44px', position: 'relative', zIndex: 1, animation: isActive ? 'breathe 2.5s ease-in-out infinite' : 'none' }}>❤️</span>

        <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 200, fontSize: '11px', letterSpacing: '0.35em', color: 'rgba(212,175,55,0.55)', textTransform: 'uppercase', position: 'relative', zIndex: 1, margin: 0 }}>
          Happy Birthday
        </p>

        <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '46px', letterSpacing: '0.15em', position: 'relative', zIndex: 1, margin: '4px 0',
          background: 'linear-gradient(135deg, #fff 0%, #D4AF37 50%, #fff 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          YASHWANTH
        </p>

        <div style={{ width: '50px', height: '1px', background: 'rgba(212,175,55,0.35)', margin: '4px 0', position: 'relative', zIndex: 1 }} />

        <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '17px', letterSpacing: '0.3em', color: 'rgba(212,175,55,0.8)', position: 'relative', zIndex: 1, margin: 0 }}>
          PARTY LEDHA
        </p>
        <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '26px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.85)', position: 'relative', zIndex: 1, margin: 0 }}>
          BASHWANTH RAO
        </p>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: '11px', color: 'rgba(255,255,255,0.18)', fontStyle: 'italic', letterSpacing: '0.2em', marginTop: '8px', position: 'relative', zIndex: 1 }}>
          B. Yashwanth Rao
        </p>
      </div>
    </motion.div>
  );
};

// ─── LIGHTBOX ────────────────────────────────────────────────────────
const Lightbox = ({ src, onClose, onPrev, onNext, hasPrev, hasNext }) => {
  useEffect(() => {
    const k = (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasNext) onNext();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
    };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, [hasPrev, hasNext, onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.97)', backdropFilter: 'blur(40px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button onClick={onClose} style={{
        position: 'absolute', top: 20, right: 24,
        color: 'rgba(255,255,255,0.5)', fontSize: 32,
        background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1, zIndex: 2,
      }}>✕</button>

      {hasPrev && (
        <button onClick={onPrev} style={{
          position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
          fontSize: 56, color: 'rgba(255,255,255,0.45)',
          background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1, zIndex: 2,
        }}>‹</button>
      )}

      <motion.img
        key={src} src={src} alt="Memory"
        initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', damping: 22, stiffness: 140 }}
        style={{
          maxWidth: '92%', maxHeight: '86vh',
          objectFit: 'contain', borderRadius: '16px',
          boxShadow: '0 40px 100px rgba(0,0,0,0.9)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
        draggable={false}
      />

      {hasNext && (
        <button onClick={onNext} style={{
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
          fontSize: 56, color: 'rgba(255,255,255,0.45)',
          background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1, zIndex: 2,
        }}>›</button>
      )}
    </motion.div>
  );
};

const Scene6_Book = ({ localStep, setHideNext, revealGallery }) => {
  const [activeIndex, setActiveIndex]   = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const finaleTriggered = useRef(false);
  const wheelThrottle   = useRef(false);
  const touchStart      = useRef(null);
  const isFinale        = activeIndex === MEMORIES.length;

  // Hide global Next button — gallery handles its own nav
  useEffect(() => { setHideNext(true); }, [setHideNext]);

  // Elegant confetti on finale
  useEffect(() => {
    if (!isFinale || finaleTriggered.current) return;
    finaleTriggered.current = true;
    
    // One large elegant burst
    confetti({ 
      particleCount: 120, spread: 100, origin: { y: 0.6 }, 
      colors: ['#D4AF37', '#fff', '#fcd34d'],
      ticks: 300, gravity: 0.6, scalar: 1.2
    });
    
    // A few slow golden fireworks afterwards
    setTimeout(() => {
      confetti({ particleCount: 40, spread: 60, origin: { x: 0.3, y: 0.5 }, colors: ['#D4AF37'], ticks: 400, gravity: 0.4 });
      confetti({ particleCount: 40, spread: 60, origin: { x: 0.7, y: 0.5 }, colors: ['#fcd34d'], ticks: 400, gravity: 0.4 });
    }, 800);
    
    setTimeout(() => {
      confetti({ particleCount: 30, spread: 80, origin: { x: 0.5, y: 0.4 }, colors: ['#ffffff', '#D4AF37'], ticks: 500, gravity: 0.3, scalar: 0.8 });
    }, 1800);
  }, [isFinale]);

  const goNext = useCallback(() => setActiveIndex((p) => Math.min(p + 1, MEMORIES.length)), []);
  const goPrev = useCallback(() => setActiveIndex((p) => Math.max(p - 1, 0)), []);

  // Keyboard (capture phase so lightbox Escape works without conflict)
  useEffect(() => {
    const k = (e) => {
      if (lightboxOpen) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft')  goPrev();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [goNext, goPrev, lightboxOpen]);

  // Mouse wheel
  useEffect(() => {
    const onWheel = (e) => {
      if (lightboxOpen || wheelThrottle.current) return;
      wheelThrottle.current = true;
      setTimeout(() => { wheelThrottle.current = false; }, 700);
      e.deltaY > 0 || e.deltaX > 0 ? goNext() : goPrev();
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [goNext, goPrev, lightboxOpen]);

  // Swipe
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd   = (e) => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) diff > 0 ? goNext() : goPrev();
    touchStart.current = null;
  };

  if (!revealGallery) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full h-full relative overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Spotlight */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
        className="spotlight"
        style={{ width: '70vw', height: '70vh', top: '10%', left: '15%' }}
      />

      {/* Progress */}
      <motion.p
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        style={{
          position: 'absolute', top: '90px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 20, whiteSpace: 'nowrap',
          fontFamily: "'Inter', sans-serif", fontWeight: 200,
          fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase',
          color: 'rgba(212,175,55,0.45)',
        }}
      >
        {isFinale ? 'The End  ✦' : `Memory ${activeIndex + 1} / ${MEMORIES.length}`}
      </motion.p>

      {/* ── CAROUSEL ── */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, z: -200 }}
        animate={{ opacity: 1, scale: 1, z: 0 }}
        transition={{ duration: 1.2, type: 'spring', damping: 20 }}
        style={{
        position: 'absolute',
        top: '108px', bottom: '104px', left: 0, right: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        perspective: '900px', perspectiveOrigin: '50% 48%',
        zIndex: 5,
      }}>
        {MEMORIES.map((mem, i) => (
          <Card
            key={mem.id}
            memory={mem}
            offset={i - activeIndex}
            isActive={i === activeIndex}
            onClick={() => setLightboxOpen(true)}
          />
        ))}
        <FinaleCard
          offset={MEMORIES.length - activeIndex}
          isActive={isFinale}
        />
      </motion.div>

      {/* ── NAVIGATION ── */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        style={{
        position: 'absolute', bottom: '32px', left: '50%',
        transform: 'translateX(-50%)', zIndex: 20,
        display: 'flex', alignItems: 'center', gap: '18px',
      }}>
        {/* Prev */}
        <motion.button
          whileHover={{ scale: activeIndex===0?1:1.1, y: activeIndex===0?0:-3 }}
          whileTap={{ scale: activeIndex===0?1:0.88 }}
          onClick={goPrev} disabled={activeIndex === 0}
          style={{
            width: '60px', height: '60px', borderRadius: '50%',
            background: 'rgba(4,3,18,0.72)', backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: activeIndex===0?'1px solid rgba(255,255,255,0.06)':'1px solid rgba(255,255,255,0.14)',
            color: activeIndex === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.85)',
            cursor: activeIndex === 0 ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: activeIndex===0?'none':'0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(96,165,250,0.15)',
          }}
        ><ChevronLeft size={22} /></motion.button>

        {/* Dots */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {Array.from({ length: TOTAL_CARDS }).map((_, i) => (
            <motion.button
              key={i} onClick={() => setActiveIndex(i)}
              animate={{
                width: i === activeIndex ? 24 : 8,
                background: i === activeIndex
                  ? 'rgba(212,175,55,1)'
                  : 'rgba(255,255,255,0.18)',
                opacity: i === activeIndex ? 1 : 0.6,
              }}
              transition={{ duration: 0.3 }}
              style={{ height: '8px', borderRadius: '4px', border: 'none', cursor: 'pointer', padding: 0 }}
            />
          ))}
        </div>

        {/* Next */}
        <motion.button
          whileHover={{ scale: isFinale ? 1 : 1.1, y: isFinale ? 0 : -3 }}
          whileTap={{ scale: isFinale ? 1 : 0.88 }}
          onClick={goNext} disabled={isFinale}
          style={{
            width: '60px', height: '60px', borderRadius: '50%',
            background: isFinale ? 'rgba(255,255,255,0.03)' : 'rgba(4,3,18,0.72)',
            backdropFilter: isFinale ? 'none' : 'blur(20px)',
            WebkitBackdropFilter: isFinale ? 'none' : 'blur(20px)',
            border: isFinale ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(255,255,255,0.14)',
            color: isFinale ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.85)',
            cursor: isFinale ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: isFinale ? 'none' : '0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(212,175,55,0.15)',
            transition: 'all 0.3s',
          }}
        ><ChevronRight size={22} /></motion.button>
      </motion.div>

      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {lightboxOpen && MEMORIES[activeIndex]?.src && (
          <Lightbox
            src={MEMORIES[activeIndex].src}
            hasPrev={activeIndex > 0}
            hasNext={activeIndex < MEMORIES.length - 1}
            onClose={() => setLightboxOpen(false)}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Scene6_Book;
