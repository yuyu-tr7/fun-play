import React,{useEffect,useRef,useState} from 'react';import{createRoot}from'react-dom/client';import{Cards}from'./Cards';import{Scene,ImageAscii}from'./Scene';import{Framia}from'./Framia';import './style.css';
const projects=[{name:'Type in orbit',type:'TYPE / SPACE / MOTION',desc:'Words with a world of their own. An exploration of typography beyond the flat screen.',tech:'Three.js · Creative coding'},{name:'A different resolution',type:'IMAGE / ASCII / TEXTURE',desc:'A picture, a thousand characters. Finding new details in the spaces between symbols.',tech:'Canvas · Image processing'},{name:'Just ducking around',type:'CHARACTERS / ASCII / 3D',desc:'A familiar little friend, reimagined one character at a time. Go ahead, give it a spin.',tech:'Three.js · Real-time ASCII'},{name:'A world of particles',type:'PARTICLES / LIGHT / SPACE',desc:'Thousands of tiny points. One small world. A quiet study in movement and light.',tech:'Three.js · Generative geometry'},{name:'Room for ideas',type:'PRODUCT / STORY / INTERACTION',desc:'Meet Framia. A playful space where tools, ideas, and a little curiosity come together.',tech:'React · Scroll storytelling'}];
function App(){const [route,setRoute]=useState(location.hash||'#/');const [about,setAbout]=useState(false);useEffect(()=>{const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')setAbout(false);};addEventListener('keydown',escape);return()=>removeEventListener('keydown',escape);},[]);useEffect(()=>{const fn=()=>{setRoute(location.hash||'#/');window.scrollTo(0,0);};addEventListener('hashchange',fn);return()=>removeEventListener('hashchange',fn);},[]);const id=Number(route.split('/')[2]);return <><header><a className="brand" href="#/">fun<span>&</span>play<sup>®</sup></a><nav><a className={route==='#/'?'active':''} href="#/">Playground <span>05</span></a><button onClick={()=>setAbout(true)}>About ↗</button></nav><span className="header-status"><i/> Open to possibilities</span></header>{route.startsWith('#/collection/')&&id>=0&&id<5?(id===4?<Framia/>:<Experiment key={id} id={id}/>):<Home/>}{route!=='#/'&&<a className="back" href="#/">↖ Back to playground</a>}{about&&<div className="modal-scrim" onClick={()=>setAbout(false)}><section className="about-modal" role="dialog" aria-modal="true" aria-label="About Fun and Play" onClick={e=>e.stopPropagation()}><button autoFocus onClick={()=>setAbout(false)} className="close">Close ×</button><span className="eyebrow">A SPACE FOR CURIOSITY</span><h2>Serious about<br/>playing.</h2><p>Fun & Play is an independent collection of experiments with type, code and interaction. Move things. Turn things. See what happens.</p><p className="muted">This first edition was built from a written brief. All visuals are generated within the project; Framia is a concept demonstration.</p><button className="pill" onClick={()=>setAbout(false)}>Let's play ↗</button></section></div>}</>;}
function Home() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [p, setP] = useState(0);
  const active = Math.max(0, Math.min(4, Math.round(p)));
  useEffect(() => {
    let target = 0, velocity = 0, frame = 0, last = performance.now();
    const update = () => {
      const el = wrap.current!;
      target = Math.max(0, Math.min(4, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight) * 4));
    };
    const tick = (now: number) => {
      const dt = Math.min(.032, (now - last) / 1000); last = now;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        progress.current = target;
      } else {
        velocity += (target - progress.current) * 90 * dt;
        velocity *= Math.exp(-19 * dt);
        progress.current += velocity * dt;
      }
      setP(progress.current);
      frame = requestAnimationFrame(tick);
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update(); frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);
  function go(index: number) {
    const el = wrap.current!;
    scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * index / 4, behavior: 'instant' });
  }
  return <><div className="home-scroll" ref={wrap}><main className="home-stage reference-layout">
    <div className="intro-line"><span>INDEPENDENT EXPERIMENTS IN DESIGN & CODE</span></div>
    <Cards progress={progress} onOpen={i => { location.hash = `/collection/${i}`; }} />
    <div className="hero-title"><h1>Digital<br/><span>Playground.</span></h1></div>
    <div className="work-meta" key={active}>
      <div><span>Collection</span><b>00{active + 1}</b></div>
      <div><span>Built with</span><b>{projects[active].tech.split(' · ').map(t => <React.Fragment key={t}>{t}<br/></React.Fragment>)}</b></div>
      <div><span>Approach</span><b>Explore.<br/>Interact.<br/>Play.</b></div>
    </div>
    <aside className="project-reel" aria-label="Experiments">
      {Array.from({ length: 11 }, (_, slot) => {
        const n = slot - 3;
        const index = (n + 10) % 5;
        const d = n - p;
        const current = Math.abs(d) < .5;
        return <a className={'reel-item ' + (current ? 'is-current' : '')} key={slot}
          href={`#/collection/${index}`} aria-hidden={!current} tabIndex={current ? 0 : -1}
          style={{ transform: `translateY(calc(-50% + ${d * 182}px))`, opacity: Math.max(0, 1 - Math.abs(d) * .78), pointerEvents: current ? 'auto' : 'none' }}>
          <span>{projects[index].type.split(' / ').slice(0, 2).join(' / ')}</span>
          <h2>{projects[index].name}</h2><i>—</i><p>{projects[index].desc}</p>
          <b className="reel-open">Explore experiment ↗</b>
        </a>;
      })}
    </aside>
    <div className="large-counter"><span>Selected experiments</span><strong>{String(active + 1).padStart(2, '0')}</strong><small>/05</small></div>
    <div className="stage-bottom"><div className="scroll-hint">SCROLL TO PLAY ↓</div>
      <div className="collection-control"><div className="segments">{projects.map((q, i) => <button key={q.name} aria-label={`View ${q.name}`} aria-pressed={active === i} onClick={() => go(i)}><i style={{ transform: `scaleX(${Math.max(0, Math.min(1, p - i + 1))})` }}/></button>)}</div></div>
      <a className="small-note" href={`#/collection/${active}`}>Open experiment ↗</a>
    </div>
  </main></div><footer className="home-footer"><h2>Keep your<br/>curiosity close.<span>✳</span></h2><button className="pill" onClick={() => go(0)}>Play it again ↑</button><div><span>Fun & Play © 2026</span><span>Made of code. Driven by curiosity.</span></div></footer></>;
}
function Experiment({id}:{id:number}){const [speed,setSpeed]=useState(matchMedia('(prefers-reduced-motion: reduce)').matches?0:1),[density,setDensity]=useState(90),[contrast,setContrast]=useState(1.3),[word,setWord]=useState('FUN & PLAY • ');return <main className="experiment"><div className="experiment-heading"><div><span className="eyebrow">COLLECTION 00{id+1} / {projects[id].type}</span><h1>{projects[id].name}<span>↗</span></h1></div><p>{projects[id].desc}</p></div><div className="experiment-stage">{id===1?<ImageAscii density={density} contrast={contrast}/>:<Scene kind={id} speed={speed} density={density} word={word}/>}<span className="interaction-note">{id===1?'MOVE YOUR MOUSE · TRY YOUR OWN IMAGE':'DRAG TO ROTATE · SCROLL TO ZOOM'}</span><span className="live-label"><i/> LIVE EXPERIMENT</span></div><div className="experiment-controls">{id===0&&<label>Your words<input value={word} maxLength={28} onChange={e=>setWord(e.target.value)}/></label>}{id!==1&&<label>Rotation speed<input aria-label="Rotation speed" type="range" min="0" max="3" step=".1" value={speed} onChange={e=>setSpeed(+e.target.value)}/><span>{speed.toFixed(1)}×</span></label>}{(id===1||id===2)&&<label>Character density<input aria-label="Character density" type="range" min="45" max="140" value={density} onChange={e=>setDensity(+e.target.value)}/><span>{density}</span></label>}{id===1&&<label>Contrast<input aria-label="Contrast" type="range" min=".4" max="3" step=".1" value={contrast} onChange={e=>setContrast(+e.target.value)}/></label>}<button onClick={()=>{setSpeed(1);setDensity(90);setContrast(1.3);setWord('FUN & PLAY • ');}}>Reset controls ↺</button><a href={`#/collection/${(id+1)%5}`}>Next experiment ↗</a></div></main>;}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
