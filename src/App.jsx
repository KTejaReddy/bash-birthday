import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Scene1_Intro       from './scenes/Scene1_Intro';
import Scene2_Analysis    from './scenes/Scene2_Analysis';
import Scene3_Discovery   from './scenes/Scene3_Discovery';
import Scene4_Ready       from './scenes/Scene4_Ready';
import Scene5_Countdown   from './scenes/Scene5_Countdown';
import Scene6_Book        from './scenes/Scene6_Book';
import WormholeTransition from './components/WormholeTransition';

const SCENE_STEPS = { 1:6, 2:9, 3:5, 4:4, 5:5, 6:1 };
const TOTAL_STEPS = Object.values(SCENE_STEPS).reduce((a,b)=>a+b,0);

// Per-scene aurora colors
const SCENE_ORBS = {
  1: [['29,78,216',0.22],['124,58,237',0.18]],
  2: [['6,182,212',0.20],['29,78,216',0.18]],
  3: [['234,88,12',0.22],['239,68,68',0.18]],
  4: [['124,58,237',0.22],['236,72,153',0.18]],
  5: [['124,58,237',0.20],['217,70,239',0.18]],
  6: [['16,185,129',0.16],['212,175,55',0.14]],
};

// ─── AURORA ────────────────────────────────────────────────────────────
const AuroraBg = ({ scene, mx, my }) => {
  const [[c1,a1],[c2,a2]] = SCENE_ORBS[scene]||SCENE_ORBS[1];
  return (
    <div style={{ position:'absolute',inset:0,zIndex:0,overflow:'hidden',background:'#010108' }}>
      <div style={{
        position:'absolute', width:'95%', height:'85%',
        top:'-25%', left:'-22%', borderRadius:'50%',
        background:`radial-gradient(ellipse at center,rgba(${c1},${a1}) 0%,transparent 70%)`,
        filter:'blur(65px)',
        animation:'auroraFloat 22s ease-in-out infinite alternate',
        transform:`translate(${(mx-0.5)*-20}px,${(my-0.5)*-16}px)`,
        transition:'transform 1.2s cubic-bezier(0.25,0.46,0.45,0.94)',
      }}/>
      <div style={{
        position:'absolute', width:'80%', height:'75%',
        bottom:'-15%', right:'-15%', borderRadius:'50%',
        background:`radial-gradient(ellipse at center,rgba(${c2},${a2}) 0%,transparent 70%)`,
        filter:'blur(75px)',
        animation:'orbDrift 26s ease-in-out infinite alternate-reverse',
        transform:`translate(${(mx-0.5)*18}px,${(my-0.5)*14}px)`,
        transition:'transform 1.2s cubic-bezier(0.25,0.46,0.45,0.94)',
      }}/>
      <div style={{
        position:'absolute', width:'55%', height:'55%',
        top:'28%', left:'22%', borderRadius:'50%',
        background:'radial-gradient(ellipse at center,rgba(212,175,55,0.05) 0%,transparent 70%)',
        filter:'blur(45px)',
        animation:'breathe 10s ease-in-out infinite',
      }}/>
    </div>
  );
};

// ─── STARS ────────────────────────────────────────────────────────────
const STAR_DATA = Array.from({length:50},(_,i)=>({
  id:i, x:Math.random()*100, y:Math.random()*100,
  s:Math.random()*1.6+0.4,
  d:Math.random()*4+2.5, del:Math.random()*7,
}));
const Stars = () => (
  <div style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:1}}>
    {STAR_DATA.map(s=>(
      <div key={s.id} style={{
        position:'absolute', left:`${s.x}%`, top:`${s.y}%`,
        width:s.s, height:s.s, borderRadius:'50%',
        background:'rgba(255,255,255,0.85)',
        animation:`starTwinkle ${s.d}s ${s.del}s ease-in-out infinite`,
      }}/>
    ))}
  </div>
);

// ─── PARTICLES ────────────────────────────────────────────────────────
const PARTICLE_PALETTES = {
  1:['rgba(96,165,250,0.8)','rgba(167,139,250,0.7)','rgba(244,114,182,0.6)'],
  2:['rgba(6,182,212,0.8)','rgba(96,165,250,0.7)','rgba(167,139,250,0.6)'],
  3:['rgba(251,146,60,0.8)','rgba(239,68,68,0.7)','rgba(251,191,36,0.6)'],
  4:['rgba(167,139,250,0.8)','rgba(236,72,153,0.7)','rgba(217,70,239,0.6)'],
  5:['rgba(217,70,239,0.8)','rgba(236,72,153,0.7)','rgba(167,139,250,0.6)'],
  6:['rgba(16,185,129,0.7)','rgba(212,175,55,0.7)','rgba(52,211,153,0.6)'],
};
const PARTICLE_DATA = Array.from({length:25},(_,i)=>({
  id:i, x:Math.random()*100, size:Math.random()*2.2+0.9,
  dur:Math.random()*15+11, del:-(Math.random()*20),
}));
const Particles = ({ scene }) => {
  const cols = PARTICLE_PALETTES[scene]||PARTICLE_PALETTES[1];
  return (
    <div style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:4,overflow:'hidden'}}>
      {PARTICLE_DATA.map(p=>(
        <div key={p.id} style={{
          position:'absolute', left:`${p.x}%`, bottom:'-8px',
          width:p.size, height:p.size, borderRadius:'50%',
          background:cols[p.id%cols.length],
          boxShadow:`0 0 ${p.size*4}px ${cols[p.id%cols.length]}`,
          animation:`particleDrift ${p.dur}s ${p.del}s linear infinite`,
        }}/>
      ))}
    </div>
  );
};

// ─── LIGHT RAYS ───────────────────────────────────────────────────────
const LightRay = () => (
  <div style={{
    position:'absolute', inset:0, pointerEvents:'none', zIndex:2, overflow:'hidden',
  }}>
    <div style={{
      position:'absolute', top:0, width:'1px', height:'100%',
      left:'35%',
      background:'linear-gradient(to bottom,transparent,rgba(212,175,55,0.06),transparent)',
      animation:'lightLeak 18s 2s ease-in-out infinite',
    }}/>
    <div style={{
      position:'absolute', top:0, width:'1px', height:'100%',
      left:'68%',
      background:'linear-gradient(to bottom,transparent,rgba(6,182,212,0.05),transparent)',
      animation:'lightLeak 22s 8s ease-in-out infinite',
    }}/>
  </div>
);

// ─── SCENE VARIANTS ───────────────────────────────────────────────────
const variants = {
  enter: d => ({ opacity:0, scale:d>0?1.04:0.96, filter:'blur(14px)', y:d>0?16:-12 }),
  center: { opacity:1, scale:1, filter:'blur(0px)', y:0,
    transition:{ duration:0.7, ease:[0.22,1,0.36,1] } },
  exit: d => ({ opacity:0, scale:d>0?0.97:1.03, filter:'blur(12px)', y:d>0?-10:14,
    transition:{ duration:0.4, ease:[0.55,0,1,0.45] } }),
};

// ─── APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [globalStep, setGlobalStep] = useState(1);
  const [hideNext, setHideNext]     = useState(false);
  const [direction, setDirection]   = useState(1);
  const [mouseX, setMouseX]         = useState(0.5);
  const [mouseY, setMouseY]         = useState(0.5);
  
  // Cinematic states
  const [startCinematic, setStartCinematic] = useState(false);
  const [revealGallery, setRevealGallery]   = useState(false);

  useEffect(()=>{
    const m=e=>{setMouseX(e.clientX/window.innerWidth);setMouseY(e.clientY/window.innerHeight);};
    window.addEventListener('mousemove',m);
    return ()=>window.removeEventListener('mousemove',m);
  },[]);
  useEffect(()=>{
    let last = 0;
    const g=e=>{
      const now = Date.now();
      if (now - last < 50) return; // Throttle to 20fps
      if(e.gamma!=null){
        last = now;
        setMouseX((e.gamma+45)/90);setMouseY((e.beta+45)/90);
      }
    };
    window.addEventListener('deviceorientation',g);
    return ()=>window.removeEventListener('deviceorientation',g);
  },[]);

  // Compute current scene
  let acc=0, currentScene=1, localStep=1;
  for(let i=1;i<=6;i++){
    const s=SCENE_STEPS[i];
    if(globalStep<=acc+s){currentScene=i;localStep=globalStep-acc;break;}
    acc+=s;
  }

  const handleNext = useCallback(()=>{
    if(globalStep<TOTAL_STEPS){
      if(globalStep === 29 && !startCinematic) {
        setStartCinematic(true);
      } else {
        setDirection(1);setGlobalStep(p=>p+1);
      }
    }
  },[globalStep, startCinematic]);
  const handleBack = useCallback(()=>{
    if(globalStep>1){setDirection(-1);setGlobalStep(p=>p-1);}
  },[globalStep]);

  useEffect(()=>{
    const k=e=>{
      if(e.key==='ArrowRight'||e.key==='Enter'){if(!hideNext)handleNext();}
      if(e.key==='ArrowLeft')handleBack();
    };
    window.addEventListener('keydown',k);
    return ()=>window.removeEventListener('keydown',k);
  },[hideNext,handleNext,handleBack]);

  // Show back button everywhere except scene 6 (gallery handles its own nav)
  const showBack = globalStep>1 && currentScene<6;

  const renderScene = ()=>{
    const props={localStep, handleNext, setHideNext};
    switch(currentScene){
      case 1:return<Scene1_Intro      key="s1" {...props}/>;
      case 2:return<Scene2_Analysis   key="s2" {...props}/>;
      case 3:return<Scene3_Discovery  key="s3" {...props}/>;
      case 4:return<Scene4_Ready      key="s4" {...props}/>;
      case 5:return<Scene5_Countdown  key="s5" {...props}/>;
      case 6:return<Scene6_Book       key="s6" {...props} revealGallery={revealGallery} />;
      default:return null;
    }
  };

  return (
    <div style={{
      width:'100vw', height:'100svh', overflow:'hidden',
      display:'flex', alignItems:'center', justifyContent:'center',
      background:'#010108', position:'relative',
    }}>
      {/* Wide-screen bg */}
      <div style={{
        position:'absolute',inset:0,zIndex:0,
        background:'radial-gradient(ellipse 70% 70% at 50% 50%,rgba(124,58,237,0.06) 0%,#010108 70%)',
      }}/>

      {/* Mobile canvas — max 430px */}
      <div style={{
        width:'min(430px,100vw)', height:'100svh',
        position:'relative', overflow:'hidden', zIndex:1, flexShrink:0,
      }}>
        {/* Layers */}
        <AuroraBg scene={currentScene} mx={mouseX} my={mouseY}/>
        <Stars/>
        <LightRay/>
        <div className="noise-overlay" style={{position:'absolute'}}/>
        <div className="vignette"/>
        <Particles scene={currentScene}/>

        {/* Navigation — on top of everything */}
        <Navigation
          step={globalStep} totalSteps={TOTAL_STEPS}
          onNext={handleNext} onBack={handleBack}
          hideNext={hideNext} showBack={showBack}
        />

        {/* Scene */}
        <AnimatePresence custom={direction}>
          <motion.div
            key={`scene-${currentScene}`}
            custom={direction}
            variants={variants}
            initial="enter" animate="center" exit="exit"
            style={{position:'absolute',inset:0,zIndex:10}}
          >
            {renderScene()}
          </motion.div>
        </AnimatePresence>

        {/* Wormhole cinematic overlay */}
        {startCinematic && (
          <WormholeTransition 
            onScreenBlack={() => {
              setDirection(1);
              setGlobalStep(30);
            }} 
            onRevealGallery={() => {
              setRevealGallery(true);
            }}
            onComplete={() => {
              setStartCinematic(false);
            }} 
          />
        )}
      </div>
    </div>
  );
}
