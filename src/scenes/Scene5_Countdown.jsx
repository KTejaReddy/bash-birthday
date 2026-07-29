import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* Scene palette: Purple → Pink, each number gets its own gradient */

const GRADIENT_MAP = {
  5:'linear-gradient(135deg,#06b6d4,#3b82f6)',
  4:'linear-gradient(135deg,#7c3aed,#ec4899)',
  3:'linear-gradient(135deg,#D4AF37,#f59e0b)',
  2:'linear-gradient(135deg,#ec4899,#d946ef)',
  1:'linear-gradient(135deg,#f59e0b,#D4AF37)',
};
const GLOW_MAP = {
  5:'rgba(6,182,212,0.72)',
  4:'rgba(124,58,237,0.72)',
  3:'rgba(212,175,55,0.72)',
  2:'rgba(236,72,153,0.72)',
  1:'rgba(245,158,11,0.8)',
};
const BG_MAP = {
  5:'rgba(6,182,212,0.12)',
  4:'rgba(124,58,237,0.12)',
  3:'rgba(212,175,55,0.12)',
  2:'rgba(236,72,153,0.12)',
  1:'rgba(245,158,11,0.14)',
};

const Scene5_Countdown = ({ localStep }) => {
  const number   = 6 - localStep;
  const gradient = GRADIENT_MAP[number] || GRADIENT_MAP[1];
  const glow     = GLOW_MAP[number]     || GLOW_MAP[1];
  const bg       = BG_MAP[number]       || BG_MAP[1];

  return (
    <div style={{
      position:'absolute', inset:0,
      paddingTop:'84px', paddingBottom:'112px',
      display:'flex', alignItems:'center', justifyContent:'center',
      overflow:'hidden',
    }}>
      {/* Pulsing background blob — CSS animation, NOT Framer repeat:Infinity */}
      <div style={{
        position:'absolute', width:'70vw', height:'70vw',
        maxWidth:'340px', maxHeight:'340px',
        borderRadius:'50%',
        background:`radial-gradient(ellipse at center,${bg.replace('0.12','0.25')} 0%,${bg} 55%,transparent 72%)`,
        filter:'blur(45px)',
        animation:'breathe 4s ease-in-out infinite',
        pointerEvents:'none',
      }}/>

      <AnimatePresence mode="wait">
        <motion.div
          key={`num-${number}`}
          initial={{scale:3.2,opacity:0,filter:'blur(36px)'}}
          animate={{scale:1,opacity:1,filter:'blur(0px)'}}
          exit={{scale:0.1,opacity:0,filter:'blur(36px)'}}
          transition={{duration:0.6,ease:[0.22,1,0.36,1]}}
          style={{position:'relative',display:'flex',alignItems:'center',justifyContent:'center'}}
        >
          {/* Outer ring — CSS spin */}
          <div style={{
            position:'absolute',
            width:'clamp(220px,52vw,310px)',
            height:'clamp(220px,52vw,310px)',
            borderRadius:'50%',
            background:`conic-gradient(from 0deg,${gradient},transparent 60%)`,
            animation:'rotate360 7s linear infinite',
            opacity:0.4,
          }}/>
          {/* Inner ring — CSS spin reverse */}
          <div style={{
            position:'absolute',
            width:'clamp(160px,38vw,230px)',
            height:'clamp(160px,38vw,230px)',
            borderRadius:'50%',
            border:`1px solid ${glow.replace('0.72','0.12')}`,
            animation:'rotate360 5s linear infinite reverse',
          }}/>
          {/* Number */}
          <motion.span
            initial={{x:0,y:0}}
            animate={{x:[-5,7,-4,5,0],y:[4,-6,4,-3,0]}}
            transition={{duration:0.38,delay:0.32}}
            className="hero-title select-none"
            style={{
              fontSize:'clamp(120px,30vw,200px)',
              lineHeight:1,
              background:gradient,
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
              filter:`drop-shadow(0 0 38px ${glow}) drop-shadow(0 0 70px ${glow.replace('0.72','0.2')})`,
              position:'relative',zIndex:2,
              userSelect:'none',
            }}
          >
            {number}
          </motion.span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Scene5_Countdown;
