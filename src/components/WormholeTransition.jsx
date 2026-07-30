import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const PARTICLE_COUNT = 30;
const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  x: (Math.random() - 0.5) * 100,
  y: (Math.random() - 0.5) * 100,
  size: Math.random() * 4 + 1.5,
  delay: Math.random() * 2,
}));

const WormholeTransition = ({ onScreenBlack, onRevealGallery, onComplete }) => {
  const [phase, setPhase] = useState('flash'); 
  /*
    FAST TIMELINE:
    0.0s: flash
    0.1s: celebration (HAPPY BIRTHDAY + Confetti)
    0.7s: fade (Text vanishes, gallery reveals)
    1.0s: done
  */

  useEffect(() => {
    let tFlash = setTimeout(() => {
      setPhase('celebration');
      // Fire elegant confetti burst immediately after flash
      confetti({
        particleCount: 40, spread: 80, origin: { y: 0.55 },
        colors: ['#D4AF37', '#ffffff', '#fcd34d'],
        ticks: 200, gravity: 0.8, scalar: 1.0
      });
      onScreenBlack(); // Swap out Scene 5 quietly
    }, 100);

    let tFade = setTimeout(() => {
      setPhase('fade');
      onRevealGallery(); // Instantly trigger Scene 6 animations
    }, 700);

    let tDone = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1000);

    return () => {
      clearTimeout(tFlash); clearTimeout(tFade); clearTimeout(tDone);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'done') return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 99999, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* 1. Flash */}
      <AnimatePresence>
        {phase === 'flash' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            style={{ position: 'absolute', inset: 0, backgroundColor: '#fff' }}
          />
        )}
      </AnimatePresence>

      {/* 2. Floating Particles */}
      <AnimatePresence>
        {(phase === 'celebration' || phase === 'fade') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'fade' ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {PARTICLES.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 0.6, 0.1, 0.6], scale: 1 }}
                transition={{ duration: 2, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  left: `calc(50% + ${p.x}%)`, top: `calc(50% + ${p.y}%)`,
                  width: p.size, height: p.size, borderRadius: '50%',
                  background: '#D4AF37',
                  boxShadow: `0 0 ${p.size * 2}px #D4AF37`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. The Luxurious Text (HAPPY BIRTHDAY) */}
      <AnimatePresence>
        {phase === 'celebration' && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.05, opacity: 0, filter: 'blur(5px)' }}
            transition={{ 
              duration: 0.5, 
              exit: { duration: 0.3, ease: "easeOut" }
            }}
            style={{
              position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'
            }}
          >
            <h1 className="shimmer-text" style={{
              fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(64px, 15vw, 96px)', letterSpacing: '0.2em', margin: 0, lineHeight: 1,
              background: 'linear-gradient(120deg, #fff 0%, #D4AF37 40%, #fff 50%, #D4AF37 60%, #fff 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              animation: 'shimmerSweep 1.5s linear infinite',
              textShadow: '0 0 60px rgba(212,175,55,0.6)',
              textAlign: 'center'
            }}>
              HAPPY<br/>BIRTHDAY
            </h1>
            
            {/* Background Soft Glow */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ duration: 0.5 }}
              style={{
                position: 'absolute', inset: -40, background: 'radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)', filter: 'blur(30px)', zIndex: -1, borderRadius: '50%'
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes shimmerSweep {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
};

export default WormholeTransition;
