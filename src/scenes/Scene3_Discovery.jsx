import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* Scene palette: Orange → Red */

const Scene3_Discovery = ({ localStep }) => (
  <div style={{
    position:'absolute', inset:0,
    paddingTop:'84px', paddingBottom:'112px',
    paddingLeft:'24px', paddingRight:'24px',
    display:'flex', flexDirection:'column',
    alignItems:'center', justifyContent:'center',
    overflow:'hidden',
  }}>

    {/* Orange ambient */}
    <div style={{
      position:'absolute', width:'75%', height:'65%',
      top:'18%', left:'12%', borderRadius:'50%',
      background:'radial-gradient(ellipse,rgba(234,88,12,0.16) 0%,rgba(239,68,68,0.08) 55%,transparent 70%)',
      filter:'blur(45px)', animation:'breathe 5s ease-in-out infinite',
      pointerEvents:'none',
    }}/>

    <AnimatePresence mode="wait">

      {/* ── STEP 1: BREAKING NEWS ── */}
      {localStep===1&&(
        <motion.div
          key="news"
          initial={{scale:3,opacity:0}}
          animate={{scale:1,opacity:1}}
          exit={{scale:0.2,opacity:0,filter:'blur(20px)'}}
          transition={{duration:0.65,ease:[0.22,1,0.36,1]}}
          style={{textAlign:'center',transform:'rotate(-3deg)',width:'100%'}}
        >
          <div style={{
            background:'linear-gradient(135deg,#dc2626,#ef4444)',
            padding:'10px 20px 8px',
            boxShadow:'0 0 40px rgba(239,68,68,0.65),0 8px 28px rgba(0,0,0,0.5)',
            border:'2px solid rgba(255,255,255,0.18)',
          }}>
            <p className="hero-title" style={{
              fontSize:'clamp(36px,11vw,60px)',
              letterSpacing:'0.1em',color:'#fff',
              textShadow:'0 0 18px rgba(255,255,255,0.35)',
              whiteSpace:'nowrap',
            }}>
              BREAKING NEWS
            </p>
          </div>
          <div style={{
            marginTop:'8px',
            background:'rgba(239,68,68,0.12)',
            border:'1px solid rgba(239,68,68,0.28)',
            borderRadius:'4px',padding:'3px 14px',
          }}>
            <p style={{fontFamily:"'Inter',sans-serif",fontWeight:200,fontSize:'9px',letterSpacing:'0.32em',color:'rgba(239,68,68,0.75)',textTransform:'uppercase'}}>
              LIVE UPDATE • BREAKING
            </p>
          </div>
        </motion.div>
      )}

      {/* ── STEP 2 ── */}
      {localStep===2&&(
        <motion.div key="found"
          initial={{opacity:0,x:-36,filter:'blur(10px)'}}
          animate={{opacity:1,x:0,filter:'blur(0px)'}}
          exit={{opacity:0,x:36,filter:'blur(10px)'}}
          transition={{duration:0.65,ease:[0.22,1,0.36,1]}}
          style={{textAlign:'center',width:'100%'}}
        >
          <p style={{
            fontFamily:"'Poppins',sans-serif",fontWeight:200,fontStyle:'italic',
            fontSize:'clamp(20px,5.5vw,30px)',
            color:'rgba(255,255,255,0.78)',lineHeight:1.6,
            wordBreak:'break-word',
          }}>
            "We finally found him..."
          </p>
        </motion.div>
      )}

      {/* ── STEP 3 ── */}
      {localStep===3&&(
        <motion.div key="zoo"
          initial={{opacity:0,y:36,filter:'blur(10px)'}}
          animate={{opacity:1,y:0,filter:'blur(0px)'}}
          exit={{opacity:0,y:-36,filter:'blur(10px)'}}
          transition={{duration:0.65,ease:[0.22,1,0.36,1]}}
          style={{textAlign:'center',width:'100%'}}
        >
          <p style={{
            fontFamily:"'Poppins',sans-serif",fontWeight:700,
            fontSize:'clamp(26px,7.5vw,44px)',lineHeight:1.3,
            background:'linear-gradient(135deg,#fb923c,#ef4444)',
            WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
            filter:'drop-shadow(0 0 18px rgba(239,68,68,0.5))',
            wordBreak:'break-word',
          }}>
            ...in the Zoo.
          </p>
        </motion.div>
      )}

      {/* ── STEP 4+: Image ── */}
      {localStep>=4&&(
        <motion.div
          key="img"
          initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}
          style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'16px',width:'100%'}}
        >
          <motion.div
            initial={{rotate:540,scale:0,opacity:0}}
            animate={{rotate:0,scale:1,opacity:1}}
            transition={{type:'spring',damping:15,stiffness:65,delay:0.08}}
            style={{position:'relative',padding:'3px'}}
          >
            {/* Glow behind */}
            <div style={{
              position:'absolute',inset:'-14px',borderRadius:'22px',
              background:'radial-gradient(ellipse,rgba(239,68,68,0.3) 0%,transparent 70%)',
              filter:'blur(16px)',
            }}/>
            {/* Animated border */}
            <div style={{
              position:'absolute',inset:0,borderRadius:'22px',
              background:'linear-gradient(135deg,#fb923c,#ef4444,#dc2626,#fb923c)',
              animation:'rotate360 4s linear infinite',opacity:0.75,
            }}/>
            <div style={{
              width:'clamp(180px,46vw,240px)',height:'clamp(180px,46vw,240px)',
              borderRadius:'20px',overflow:'hidden',position:'relative',zIndex:1,
              background:'#010108',
            }}>
              <img src="/zoo.jpg" alt="Zoo"
                style={{width:'100%',height:'100%',objectFit:'cover'}}/>
            </div>
          </motion.div>

          <AnimatePresence>
            {localStep>=5&&(
              <motion.div
                initial={{opacity:0,y:18,scale:0.85}}
                animate={{opacity:1,y:0,scale:1}}
                transition={{duration:0.55,ease:[0.22,1,0.36,1]}}
                style={{
                  padding:'9px 22px',
                  background:'rgba(16,185,129,0.1)',
                  border:'1px solid rgba(16,185,129,0.38)',
                  borderRadius:'12px',
                  boxShadow:'0 0 22px rgba(16,185,129,0.22)',
                }}
              >
                <p className="hero-title"
                  style={{
                    fontSize:'clamp(16px,5vw,24px)',letterSpacing:'0.22em',
                    background:'linear-gradient(135deg,#10b981,#34d399,#6ee7b7)',
                    WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
                    filter:'drop-shadow(0 0 10px rgba(16,185,129,0.5))',
                    whiteSpace:'nowrap',
                  }}>
                  ✓ IDENTITY CONFIRMED
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default Scene3_Discovery;
