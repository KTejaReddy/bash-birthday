import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/*
  Scene palette: Blue → Purple
  Safe area: top 84px (nav bar), bottom 112px (nav buttons)
  Content width: 100% - 48px (24px each side)
*/

const fade = {
  hidden:  { opacity:0, y:20, filter:'blur(8px)' },
  visible: { opacity:1, y:0, filter:'blur(0px)',  transition:{ duration:0.85, ease:[0.22,1,0.36,1] } },
  exit:    { opacity:0, y:-14, filter:'blur(8px)', transition:{ duration:0.4 } },
};

const QUOTES = [
  { step:1, line:'We all have that one EP birthday' },
  { step:2, line:'Zindagilo change avvani vaadu' },
  { step:3, line:'Except his age.' },
];

const Scene1_Intro = ({ localStep }) => (
  <div style={{
    position:'absolute', inset:0,
    paddingTop:'84px', paddingBottom:'112px',
    paddingLeft:'24px', paddingRight:'24px',
    display:'flex', flexDirection:'column',
    alignItems:'center', justifyContent:'center',
    overflow:'hidden',
  }}>

    <AnimatePresence mode="wait">

      {/* ── QUOTES 1-3 ── */}
      {QUOTES.map(({step,line})=>localStep===step&&(
        <motion.div
          key={`q${step}`}
          variants={fade} initial="hidden" animate="visible" exit="exit"
          style={{textAlign:'center',width:'100%'}}
        >
          <div style={{
            fontFamily:'Georgia,serif', fontSize:'72px', lineHeight:'0.55',
            color:'rgba(96,165,250,0.1)', userSelect:'none',
            marginBottom:'-6px',
          }}>"</div>
          <p style={{
            fontFamily:"'Poppins',sans-serif", fontWeight:300, fontStyle:'italic',
            fontSize:'clamp(16px,4.8vw,22px)', lineHeight:1.7,
            color:'rgba(255,255,255,0.72)', letterSpacing:'0.01em',
            wordBreak:'break-word',
          }}>
            {line}
          </p>
        </motion.div>
      ))}

      {/* ── STEP 4: VAADE ── */}
      {localStep===4&&(
        <motion.div
          key="vaade"
          initial={{opacity:0,scale:0.55,filter:'blur(28px)'}}
          animate={{opacity:1,scale:1,filter:'blur(0px)'}}
          exit={{opacity:0,scale:1.15,filter:'blur(22px)'}}
          transition={{duration:0.85,ease:[0.22,1,0.36,1]}}
          style={{textAlign:'center',width:'100%'}}
        >
          <p className="hero-title"
            style={{
              fontSize:'clamp(52px,17vw,88px)',
              letterSpacing:'0.2em', lineHeight:0.9,
              background:'linear-gradient(135deg,#f59e0b,#D4AF37,#fbbf24)',
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
              filter:'drop-shadow(0 0 40px rgba(212,175,55,0.55))',
              wordBreak:'keep-all', whiteSpace:'nowrap',
            }}
          >
            VAADE...
          </p>
        </motion.div>
      )}

      {/* ── STEP 5+: NAME + PORTRAIT ── */}
      {localStep>=5&&(
        <motion.div
          key="main"
          initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.55}}
          style={{
            display:'flex',flexDirection:'column',
            alignItems:'center', gap:'14px', width:'100%',
          }}
        >
          <motion.p
            initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.15}}
            style={{
              fontFamily:"'Inter',sans-serif",fontWeight:200,
              fontSize:'9px',letterSpacing:'0.38em',textTransform:'uppercase',
              color:'rgba(212,175,55,0.45)',
            }}
          >
            introducing
          </motion.p>

          <motion.h1
            initial={{opacity:0,scale:0.4,filter:'blur(32px)'}}
            animate={{opacity:1,scale:1,filter:'blur(0px)'}}
            transition={{duration:1.3,ease:[0.22,1,0.36,1],delay:0.08}}
            className="hero-title"
            style={{
              fontSize:'clamp(52px,15vw,76px)',
              letterSpacing:'0.14em', lineHeight:0.9,
              background:'linear-gradient(135deg,#ffffff 0%,#D4AF37 40%,#f59e0b 70%,#ffffff 100%)',
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
              filter:'drop-shadow(0 0 36px rgba(212,175,55,0.5))',
              textAlign:'center', wordBreak:'keep-all', whiteSpace:'nowrap',
            }}
          >
            YASHWANTH
          </motion.h1>

          {/* Portrait */}
          <AnimatePresence>
            {localStep>=6&&(
              <motion.div
                initial={{opacity:0,scale:0.6,y:28}}
                animate={{opacity:1,scale:1,y:0}}
                transition={{duration:1.0,ease:[0.22,1,0.36,1],delay:0.18}}
                style={{
                  position:'relative',
                  /* Extra space for the glow ring */
                  padding:'14px',
                }}
              >
                {/* Spinning conic ring */}
                <div style={{
                  position:'absolute', inset:0, borderRadius:'50%',
                  background:'conic-gradient(from 0deg,#7c3aed,#06b6d4,#D4AF37,#ec4899,#7c3aed)',
                  animation:'rotate360 9s linear infinite', opacity:0.72,
                }}/>
                {/* Pulse glow */}
                <div style={{
                  position:'absolute',inset:'-10px',borderRadius:'50%',
                  background:'radial-gradient(ellipse at center,rgba(212,175,55,0.18),transparent 68%)',
                  animation:'breathe 3s ease-in-out infinite',
                }}/>
                {/* Photo */}
                <div style={{
                  width:'clamp(148px,38vw,200px)',height:'clamp(148px,38vw,200px)',
                  borderRadius:'50%',overflow:'hidden',
                  border:'3px solid rgba(1,1,8,1)',
                  position:'relative',zIndex:1,
                }}>
                  <img src="/intro.jpg" alt="Yashwanth"
                    style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                  <div style={{
                    position:'absolute',inset:0,borderRadius:'50%',
                    background:'radial-gradient(ellipse at center,transparent 52%,rgba(0,0,0,0.45) 100%)',
                  }}/>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default Scene1_Intro;
