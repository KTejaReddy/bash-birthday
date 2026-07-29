import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* Scene palette: Cyan → Blue */

const STATS = [
  { icon:'👤', label:'Name',            value:'YASHWANTH',          color:'#e2e8f0', accent:'rgba(226,232,240,0.1)' },
  { icon:'🧬', label:'Species',         value:'Human (Anukunta 🤔)', color:'#06b6d4', accent:'rgba(6,182,212,0.1)'  },
  { icon:'🪄', label:'Gender',          value:'Male (Probably)',     color:'#3b82f6', accent:'rgba(59,130,246,0.1)' },
  { icon:'⭐', label:'Version',         value:'19.0',               color:'#D4AF37', accent:'rgba(212,175,55,0.12)'},
  { icon:'✅', label:'Status',          value:'Alive',              color:'#10b981', accent:'rgba(16,185,129,0.1)' },
  { icon:'🎮', label:'Mode',            value:'Gaming',             color:'#60a5fa', accent:'rgba(96,165,250,0.1)' },
  { icon:'🍹', label:'Superpower',      value:'Mixing',             color:'#a78bfa', accent:'rgba(167,139,250,0.1)'},
];

const Scene2_Analysis = ({ localStep }) => (
  <div style={{
    position:'absolute', inset:0,
    paddingTop:'84px', paddingBottom:'112px',
    paddingLeft:'20px', paddingRight:'20px',
    display:'flex', flexDirection:'column',
    alignItems:'center', justifyContent:'center',
    overflow:'hidden',
  }}>

    {/* Scan beam */}
    <div style={{
      position:'absolute', left:0, right:0, height:'2px',
      background:'linear-gradient(to right,transparent,rgba(6,182,212,0.65),rgba(96,165,250,0.5),transparent)',
      filter:'blur(1px)',
      animation:'scanDown 3.2s 0.8s ease-in-out infinite',
      zIndex:20, pointerEvents:'none',
    }}/>

    <motion.div
      initial={{opacity:0,scale:0.9,y:20}}
      animate={{opacity:1,scale:1,y:0}}
      transition={{duration:0.8,ease:[0.22,1,0.36,1]}}
      style={{
        width:'100%', maxWidth:'390px',
        borderRadius:'22px',
        padding:'20px 18px',
        background:'rgba(4,3,18,0.72)',
        backdropFilter:'blur(30px)',
        WebkitBackdropFilter:'blur(30px)',
        border:'1px solid rgba(6,182,212,0.2)',
        boxShadow:'0 20px 56px rgba(0,0,0,0.6),0 0 0 1px rgba(6,182,212,0.06),inset 0 1px 0 rgba(6,182,212,0.08)',
        position:'relative', overflow:'hidden',
      }}
    >
      {/* Corner accents */}
      {[
        {top:'10px',left:'10px',borderTop:'1px solid rgba(6,182,212,0.6)',borderLeft:'1px solid rgba(6,182,212,0.6)'},
        {top:'10px',right:'10px',borderTop:'1px solid rgba(6,182,212,0.6)',borderRight:'1px solid rgba(6,182,212,0.6)'},
        {bottom:'10px',left:'10px',borderBottom:'1px solid rgba(6,182,212,0.6)',borderLeft:'1px solid rgba(6,182,212,0.6)'},
        {bottom:'10px',right:'10px',borderBottom:'1px solid rgba(6,182,212,0.6)',borderRight:'1px solid rgba(6,182,212,0.6)'},
      ].map((s,i)=>(
        <div key={i} style={{position:'absolute',width:'14px',height:'14px',...s}}/>
      ))}

      {/* Header */}
      <AnimatePresence>
        {localStep>=1&&(
          <motion.div
            initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} transition={{duration:0.6}}
            style={{marginBottom:'16px',textAlign:'center'}}
          >
            <p style={{
              fontFamily:"'Inter',sans-serif",fontWeight:200,
              fontSize:'9px',letterSpacing:'0.35em',textTransform:'uppercase',
              color:'rgba(6,182,212,0.5)',marginBottom:'5px',
            }}>◈ AI SCAN INITIATED ◈</p>
            <h2 className="hero-title"
              style={{
                fontSize:'clamp(22px,6vw,32px)',letterSpacing:'0.22em',
                background:'linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6)',
                WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
                filter:'drop-shadow(0 0 14px rgba(6,182,212,0.5))',
              }}>
              SUBJECT ANALYSIS
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      <div style={{display:'flex',flexDirection:'column',gap:'7px'}}>
        {STATS.map((stat,idx)=>localStep>=(idx+2)&&(
          <motion.div
            key={idx}
            initial={{opacity:0,x:-24,filter:'blur(6px)'}}
            animate={{opacity:1,x:0,filter:'blur(0px)'}}
            transition={{duration:0.45,ease:[0.22,1,0.36,1],delay:0.04}}
            style={{
              display:'flex',alignItems:'center',gap:'10px',
              padding:'9px 12px',borderRadius:'10px',
              background:stat.accent,
              border:`1px solid ${stat.color}22`,
            }}
          >
            {/* Icon */}
            <div style={{
              width:'30px',height:'30px',borderRadius:'8px',
              background:`${stat.color}16`,
              border:`1px solid ${stat.color}28`,
              display:'flex',alignItems:'center',justifyContent:'center',
              fontSize:'14px',flexShrink:0,
            }}>
              {stat.icon}
            </div>
            {/* Label */}
            <span style={{
              fontFamily:"'Inter',sans-serif",fontWeight:200,
              fontSize:'10px',color:'rgba(255,255,255,0.38)',
              letterSpacing:'0.14em',textTransform:'uppercase',flex:1,
              minWidth:0,
            }}>
              {stat.label}
            </span>
            {/* Value */}
            <span style={{
              fontFamily:"'Poppins',sans-serif",fontWeight:500,
              fontSize:'clamp(11px,3.2vw,13px)',
              color:stat.color,textAlign:'right',
              textShadow:`0 0 10px ${stat.color}55`,
              maxWidth:'160px',wordBreak:'break-word',
            }}>
              {stat.value}
            </span>
            {/* Dot */}
            <div style={{
              width:'5px',height:'5px',borderRadius:'50%',
              background:stat.color,flexShrink:0,
              boxShadow:`0 0 5px ${stat.color}`,
              animation:'breathe 2.2s ease-in-out infinite',
            }}/>
          </motion.div>
        ))}
      </div>

      {/* Complete */}
      <AnimatePresence>
        {localStep>=9&&(
          <motion.div
            initial={{opacity:0,y:12,scale:0.9}}
            animate={{opacity:1,y:0,scale:1}}
            transition={{duration:0.55,ease:[0.22,1,0.36,1]}}
            style={{
              marginTop:'14px',padding:'9px 14px',borderRadius:'10px',
              background:'rgba(16,185,129,0.08)',
              border:'1px solid rgba(16,185,129,0.28)',
              textAlign:'center',
            }}
          >
            <p className="hero-title"
              style={{
                fontSize:'clamp(14px,4vw,18px)',letterSpacing:'0.22em',
                background:'linear-gradient(135deg,#10b981,#34d399,#6ee7b7)',
                WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
                filter:'drop-shadow(0 0 8px rgba(16,185,129,0.5))',
              }}>
              ✓ Analysis Complete
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  </div>
);

export default Scene2_Analysis;
