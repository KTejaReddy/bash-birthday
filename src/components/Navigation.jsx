import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/*
  Layout:
  - Top center: progress bar + step counter (safe area: top 52px)
  - Bottom left: ← Previous glass circle (safe area: bottom 32px)
  - Bottom right: → Next glass circle (safe area: bottom 32px)
*/

const BTN_SIZE = 60;

const GlassBtn = ({ onClick, disabled, side, children, glowColor }) => (
  <motion.button
    onClick={disabled ? undefined : onClick}
    disabled={disabled}
    initial={{ opacity: 0, scale: 0.5, y: 24 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.4, y: 24 }}
    transition={{ type: 'spring', damping: 20, stiffness: 220 }}
    whileHover={!disabled ? { scale: 1.1, y: -3 } : {}}
    whileTap={!disabled ? { scale: 0.9 } : {}}
    style={{
      position: 'absolute',
      bottom: '32px',
      ...(side === 'left' ? { left: '24px' } : { right: '24px' }),
      width: BTN_SIZE,
      height: BTN_SIZE,
      borderRadius: '50%',
      background: disabled
        ? 'rgba(255,255,255,0.03)'
        : 'rgba(4,3,18,0.72)',
      backdropFilter: disabled ? 'none' : 'blur(20px)',
      WebkitBackdropFilter: disabled ? 'none' : 'blur(20px)',
      border: disabled
        ? '1px solid rgba(255,255,255,0.06)'
        : '1px solid rgba(255,255,255,0.14)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: disabled ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.85)',
      overflow: 'hidden',
      zIndex: 50,
      boxShadow: disabled ? 'none' : `0 8px 32px rgba(0,0,0,0.4), 0 0 20px ${glowColor || 'rgba(212,175,55,0.15)'}`,
    }}
  >
    {/* Spinning gradient ring (active only) */}
    {!disabled && (
      <div style={{
        position: 'absolute', inset: '-1px', borderRadius: '50%',
        background: `conic-gradient(from 0deg, ${glowColor || 'rgba(212,175,55,0.9)'}, rgba(124,58,237,0.6), rgba(6,182,212,0.6), ${glowColor || 'rgba(212,175,55,0.9)'})`,
        animation: 'rotate360 8s linear infinite', opacity: 0.55,
      }}/>
    )}
    {/* Inner fill */}
    <div style={{
      position: 'absolute', inset: '2px', borderRadius: '50%',
      background: disabled ? 'rgba(255,255,255,0.02)' : 'rgba(4,3,18,0.92)',
    }}/>
    {/* Ripple on press */}
    <motion.div
      style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }}
      initial={false}
      whileTap={!disabled ? { scale: 2.2, opacity: [0.6, 0] } : {}}
      transition={{ duration: 0.35 }}
    />
    <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </span>
  </motion.button>
);

const Navigation = ({ step, totalSteps, onNext, onBack, hideNext, showBack }) => {
  const pct = Math.round((step / totalSteps) * 100);

  return (
    <>
      {/* ── TOP: PROGRESS ────────────────────────────────────── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50,
        paddingTop: '52px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        background: 'linear-gradient(to bottom, rgba(1,1,8,0.88) 0%, transparent 100%)',
        paddingBottom: '16px',
        pointerEvents: 'none',
      }}>
        {/* Step label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 300,
            fontSize: '9px', letterSpacing: '0.35em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)',
          }}>
            Step
          </span>
          <span style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 500,
            fontSize: '11px', letterSpacing: '0.12em',
            background: 'linear-gradient(to right, #D4AF37, #f59e0b)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            {step}
          </span>
          <span style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 200,
            fontSize: '9px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em',
          }}>
            / {totalSteps}
          </span>
        </div>

        {/* Gradient progress bar */}
        <div style={{
          width: '96px', height: '3px',
          background: 'rgba(255,255,255,0.07)',
          borderRadius: '4px', overflow: 'hidden',
          position: 'relative',
        }}>
          <motion.div
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: '100%', borderRadius: '4px',
              background: 'linear-gradient(to right, #7c3aed, #06b6d4, #D4AF37)',
            }}
          />
          {/* Glowing dot at the end of progress */}
          <motion.div
            animate={{ left: `calc(${pct}% - 4px)` }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute', top: '50%', transform: 'translateY(-50%)',
              width: '6px', height: '6px', borderRadius: '50%',
              background: '#D4AF37',
              boxShadow: '0 0 8px rgba(212,175,55,0.9), 0 0 16px rgba(212,175,55,0.4)',
            }}
          />
        </div>
      </div>

      {/* ── BOTTOM LEFT: PREVIOUS ─────────────────────────────── */}
      <AnimatePresence>
        {showBack && (
          <GlassBtn
            key="prev" side="left" onClick={onBack} disabled={!showBack}
            glowColor="rgba(96,165,250,0.7)"
          >
            <ChevronLeft size={22}/>
          </GlassBtn>
        )}
      </AnimatePresence>

      {/* ── BOTTOM RIGHT: NEXT ────────────────────────────────── */}
      <AnimatePresence>
        {!hideNext && step < totalSteps && (
          <GlassBtn
            key="next" side="right" onClick={onNext}
            disabled={hideNext || step >= totalSteps}
            glowColor="rgba(212,175,55,0.8)"
          >
            <ChevronRight size={22}/>
          </GlassBtn>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
