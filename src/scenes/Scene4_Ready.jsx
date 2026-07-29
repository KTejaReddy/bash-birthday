import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* Scene palette: Purple → Pink */

const LINES = [
  { step:1, text:'Enough talking...', sz:'clamp(17px,4.8vw,24px)', wt:200, italic:true, col:'rgba(255,255,255,0.42)' },
  { step:2, text:'Are You Ready',     sz:'clamp(26px,7.5vw,44px)', wt:500, italic:false, col:'rgba(255,255,255,0.82)' },
  { step:3, text:'To Celebrate',      sz:'clamp(32px,9.5vw,56px)', wt:700, italic:false, grad:true },
];

const Scene4_Ready = ({ localStep }) => (
  <div style={{
    position:'absolute', inset:0,
    paddingTop:'84px', paddingBottom:'112px',
    paddingLeft:'24px', paddingRight:'24px',
    display:'flex', flexDirection:'column',
    alignItems:'center', justifyContent:'center',
    overflow:'hidden',
  }}>

    {/* Purple-pink blob */}
    <div style={{
      position:'absolute', width:'80%', height:'75%',
      top:'12%', left:'10%', borderRadius:'50%',
      background:'radial-gradient(ellipse,rgba(124,58,237,0.18) 0%,rgba(236,72,153,0.1) 55%,transparent 72%)',
      filter:'blur(50px)', animation:'breathe 5s ease-in-out infinite', pointerEvents:'none',
    }}/>

    <AnimatePresence mode="wait">

      {/* Lines 1-3 */}
      {LINES.map(({step,text,sz,wt,italic,col,grad})=>localStep===step&&(
        <motion.div
          key={`l${step}`}
          initial={{opacity:0,scale:0.78,filter:'blur(16px)'}}
          animate={{opacity:1,scale:1,filter:'blur(0px)'}}
          exit={{opacity:0,scale:1.14,filter:'blur(16px)'}}
          transition={{duration:0.72,ease:[0.22,1,0.36,1]}}
          style={{textAlign:'center',width:'100%'}}
        >
          <p style={{
            fontFamily:"'Poppins',sans-serif",fontWeight:wt,
            fontSize:sz, lineHeight:1.2,
            fontStyle:italic?'italic':'normal',
            wordBreak:'break-word',
            ...(grad?{
              background:'linear-gradient(135deg,#8b5cf6,#d946ef,#ec4899)',
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
              filter:'drop-shadow(0 0 22px rgba(124,58,237,0.5))',
            }:{color:col}),
          }}>
            {text}
          </p>
        </motion.div>
      ))}

      {/* Step 4: Birthday question */}
      {localStep>=4&&(
        <motion.div
          key="bday"
          initial={{opacity:0,y:44,scale:0.72,filter:'blur(22px)'}}
          animate={{opacity:1,y:0,scale:1,filter:'blur(0px)'}}
          transition={{duration:0.95,ease:[0.22,1,0.36,1]}}
          style={{
            display:'flex',flexDirection:'column',
            alignItems:'center',gap:'6px',textAlign:'center',width:'100%',
          }}
        >
          <p style={{
            fontFamily:"'Inter',sans-serif",fontWeight:200,
            fontSize:'9px',letterSpacing:'0.38em',textTransform:'uppercase',
            color:'rgba(167,139,250,0.45)',marginBottom:'4px',
          }}>
            are you ready for
          </p>
          <h1 className="hero-title" style={{
            fontSize:'clamp(40px,12vw,68px)',letterSpacing:'0.1em',lineHeight:0.88,
            background:'linear-gradient(135deg,#a78bfa 0%,#d946ef 40%,#ec4899 70%,#f472b6 100%)',
            WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
            filter:'drop-shadow(0 0 36px rgba(167,139,250,0.6)) drop-shadow(0 0 70px rgba(236,72,153,0.28))',
            wordBreak:'keep-all',whiteSpace:'nowrap',
          }}>
            HIS
          </h1>
          <h1 className="hero-title" style={{
            fontSize:'clamp(40px,12vw,68px)',letterSpacing:'0.1em',lineHeight:0.88,
            background:'linear-gradient(135deg,#f472b6 0%,#d946ef 50%,#a78bfa 100%)',
            WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
            filter:'drop-shadow(0 0 36px rgba(236,72,153,0.6))',
            wordBreak:'keep-all',whiteSpace:'nowrap',
          }}>
            BIRTHDAY?
          </h1>
          <motion.div
            initial={{scaleX:0}} animate={{scaleX:1}} transition={{delay:0.45,duration:0.65}}
            style={{
              width:'55%',height:'1px',marginTop:'10px',
              background:'linear-gradient(to right,transparent,rgba(167,139,250,0.55),rgba(236,72,153,0.55),transparent)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default Scene4_Ready;
