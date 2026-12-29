import { MathUtils } from "three";
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { TypeDrop } from './TypeDrop';
import { ReelTitle } from './ReelTitle';
import { PortfolioTrail } from './Portfolio';
import { OpusCase } from './OpusCase';
import { EnterCase } from './EnterCase';
import { MarkCase } from './MarkCase';
import { NodeCanvasCase } from './NodeCanvasCase';
import { FramiaExperience } from './FramiaExperience';
import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Asciify, type AsciifyCharset } from './components/canvasui/Asciify';
import './style.css';
import './collection.css';
import { About } from './About';
import { BrandRing } from './BrandRing';
import { Studio, StudioDoor } from './Studio';
import './sections.css';
import { AsciiObject } from './components/canvasui/AsciiObject';
import { ParticleObject } from './components/canvasui/ParticleObject';
import { Title3D } from './Title3D';
const photos = ['1782977389500-dd7adad33ebe','1782094002386-7d9ae1f49f50','1781499455083-6ccc3beb20cd','1779684474703-5c0519bcf7e8'];
function AsciiDemo() {
 const [charset,setCharset]=useState<AsciifyCharset>('ascii');
 const [radius,setRadius]=useState(.4);
 const [scale,setScale]=useState(1.5);
 const [full,setFull]=useState(false);
 const [photo,setPhoto]=useState(0);
 const [failed,setFailed]=useState(false);
 const [paused,setPaused]=useState(false);
 const swipeStart=useRef<{x:number;y:number}|null>(null);
 const changePhoto=(direction:number)=>{setPhoto(p=>(p+direction+photos.length)%photos.length);setFailed(false)};
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(paused||reduced.matches)return;
  const timer=window.setInterval(()=>{if(!document.hidden)changePhoto(1)},6500);
  return()=>window.clearInterval(timer);
 },[paused,photo]);
 return <>
 <section className="exhibit" aria-label="Image carousel. Use left and right arrows to change image." aria-roledescription="carousel" tabIndex={0} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setPaused(false)}} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();changePhoto(e.key==='ArrowRight'?1:-1)}}} onPointerDown={e=>{swipeStart.current={x:e.clientX,y:e.clientY}}} onPointerUp={e=>{const start=swipeStart.current;swipeStart.current=null;if(start&&Math.abs(e.clientX-start.x)>60&&Math.abs(e.clientX-start.x)>Math.abs(e.clientY-start.y)*1.5)changePhoto(e.clientX<start.x?1:-1)}} onPointerCancel={()=>{swipeStart.current=null}}><div className="exhibit-top"><span>LIVE</span><span></span><span className="live-label"><i/> ASCIIFY — 003</span></div>
 <Asciify className="asciify-stage" radius={radius} scale={scale} charset={charset} baseStrength={full?1:0} softness={.55} background={[.035,.04,.03]} backgroundOpacity={0} glow={.25} aberration={.2} followSpeed={8}>
 <div className="photo-content"><img key={photo} crossOrigin="anonymous" src={photo===2?'/images/journal-archive.jpg':photo===3?'/images/title-objects/paper-crane.png':`https://images.unsplash.com/photo-${photos[photo]}?auto=format&fit=crop&w=1800&q=85`} style={photo===3?{objectFit:'contain',objectPosition:'center',background:'#090c0b'}:photo===2?{objectFit:'contain',objectPosition:'center',background:'#e9e1d7'}:undefined} draggable={false} alt={photo===2?'A person reading in a sunlit room with books and plants':photo===3?'A child holding balloons in the sunlight, framed by a dark doorway':`Asciify sample photograph ${photo+1}`} onError={()=>setFailed(true)}/><div className="photo-type"><span>TRANSMISSION / {String(photo+1).padStart(2,'0')}</span><h2>A closer<br/>look.</h2><p>Move across the image to explore.</p></div></div>
 </Asciify>
 {failed && <p role="alert">Image unavailable. Swipe to the next photograph.</p>}
 <div className="exhibit-caption"><p>IMAGE {String(photo+1).padStart(2,'0')} / 04 <span>Photography, translated into type.</span></p><div className="carousel-indicator" aria-label={`Image ${photo+1} of ${photos.length}`}><span className="carousel-hint">Swipe to explore</span><div className="carousel-dots" aria-hidden="true">{photos.map((_,i)=><span key={i} className={i===photo?'is-active':''}/>)}</div></div></div></section>
 <section className="controls" aria-label="Effect controls"><div className="controls-heading"><span className="tiny-label">PLAY WITH THE DETAILS</span><h2>Make it<br/>your own.</h2></div><div className="control"><span className="control-label">01 <span>Character set</span></span><div className="segmented">{(['ascii','blocks','binary'] as const).map(c=><button key={c} aria-pressed={charset===c} onClick={()=>setCharset(c)}>{c==='ascii'?'ASCII':c==='blocks'?'Blocks':'01'}</button>)}</div></div><div className="control"><label className="control-label" htmlFor="radius">02 <span>Lens radius</span><output>{Math.round(radius*100)}%</output></label><input id="radius" type="range" min=".15" max=".8" step=".05" value={radius} onChange={e=>setRadius(+e.target.value)}/></div><div className="control"><label className="control-label" htmlFor="scale">03 <span>Glyph scale</span><output>{scale.toFixed(1)}</output></label><input id="scale" type="range" min=".5" max="3" step=".25" value={scale} onChange={e=>setScale(+e.target.value)}/></div><div className="control"><span className="control-label">04 <span>Coverage</span></span><div className="segmented"><button aria-pressed={!full} onClick={()=>setFull(false)}>Lens</button><button aria-pressed={full} onClick={()=>setFull(true)}>Full image</button></div></div></section>
 </>;
}
function ParticleDemo(){
 const [strength,setStrength]=useState(1.2),[size,setSize]=useState(1.4),[spin,setSpin]=useState(true);
 return <><ParticleObject color="#e0e2e5" src="/particle-globe.glb" style={{height:'clamp(380px,50vw,620px)',width:'100%'}} count={7000} size={size} strength={strength} radius={100} spring={.85} damping={.32} swirl={.5} background="#0c0b09" orbit zoom={false} drift={.12} floatIntensity={.3} autoRotate={spin}/><div className="particle-controls"><label>Displacement <input aria-label="Particle displacement" type="range" min=".3" max="2.5" step=".1" value={strength} onChange={e=>setStrength(+e.target.value)}/></label><label>Point size <input aria-label="Particle size" type="range" min="1" max="3" step=".2" value={size} onChange={e=>setSize(+e.target.value)}/></label><button aria-pressed={spin} onClick={()=>setSpin(!spin)}>{spin?'Pause rotation':'Resume rotation'}</button></div></>
}
const allCollections = [
 {slug:'floating-type', title:'Node canvas', category:'Workflow design', note:'Connect ideas, models and media in one visual workflow.', number:'01'},
 {slug:'asciify', title:'Framia MCP Promo', category:'Web design', note:'A quick tour of Framia’s creative tools inside an AI chat.', number:'02'},
 {slug:'particle-object', title:'Mark', category:'Hardware & mobile app', note:'Scan a passage with the Mark bookmark and revisit it in the app.', number:'03'},
 {slug:'enter', title:'Enter', category:'Vibe coding', note:'Build a website with chat, preview and code in one workspace.', number:'04'},
 {slug:'opus-clip', title:'OpusClip', category:'Video editing', note:'Edit clips with a transcript and timeline.', number:'05'},
 {slug:'framia', title:'Framia MCP', category:'Interactive web', note:'Creative tools for any AI.', number:'06'},
];
const collections = allCollections.filter(project => project.slug !== 'framia');
const collectionHref = (slug:string) => `/collections/${slug}`;
const Preview = React.memo(function Preview({slug}:{slug:string}) {
 if(slug==='enter') return <BendingCover src="/images/vibe-preview.png" ratio={16/10} alt="Enter workspace showing the Common Ground collection preview"/>;
 if(slug==='opus-clip') return <BendingCover src="/images/opus-monitor.png" ratio={1514/830} alt="OpusClip video editor on a desktop monitor"/>;
 if(slug==='framia') return <div className="image-preview"><img src="/images/framia-cover-v2.png" style={{objectFit:'contain',background:'#f5f4f0'}} alt="Framia MCP — For any AI"/></div>;
 if(slug==='particle-object') return <ParticleObject color="#e0e2e5" src="/particle-globe.glb" style={{height:'100%',width:'100%'}} count={6500} size={1.4} background="#0c0b09" orbit={false} zoom={false} drift={.12} floatIntensity={.3} autoRotate/>;
 if(slug==='floating-type') return <div className="type-preview"><Title3D/></div>;
 if(slug==='asciify') return <div className="image-preview"><img src="/images/asciify-cover.png" style={{objectFit:'contain',background:'#ebede9'}} alt="Advanced Layouts — graphic design composition"/></div>;
 return <div className="object-preview"><AsciiObject src="/duck.glb" style={{height:'100%',width:'100%'}} background="" color="#8b7052" colored={false} cellSize={7} orbit={false} autoRotate/><span>Small things,<br/>many characters.</span></div>;
});
function BendingCover({src,alt,ratio=16/9,trimTop=0}:{src:string;alt:string;ratio?:number;trimTop?:number}) {
 const height=1600/ratio;
 return <svg className="bending-cover" viewBox={`0 0 1600 ${height}`} role="img" aria-label={alt} style={{aspectRatio:String(ratio)}}>
  {Array.from({length:48}, (_,index) => {
    const y = index * height / 48;
    // Slight overlap prevents hairline gaps when the sheet tilts in perspective.
    const band = height / 48 + 3;
    return <svg key={index} data-bend-row={index} data-bend-height={height} x="0" y={y}
      width="1600" height={band} viewBox={`0 ${y} 1600 ${band}`} overflow="hidden">
      <image href={src} y={-trimTop} width="1600" height={height+trimTop} preserveAspectRatio="none"/>
    </svg>;
  })}
 </svg>;
}
function CollectionReel({navigate,scroll}:{scroll:React.RefObject<Lenis | null>;navigate:(e:React.MouseEvent<HTMLAnchorElement>,to:string)=>void}) {
 const root=useRef<HTMLElement>(null);
 const progress=0;
 const selectProject=(index:number)=>{
  const reel=root.current;
  if(!reel)return;
  const travel=reel.offsetHeight-window.innerHeight;
  const top = reel.offsetTop + travel * index / (collections.length - 1);
  if (scroll.current) scroll.current.scrollTo(top);
  else window.scrollTo({top, behavior: 'instant'});
 };
 const [active,setActive]=useState(0);
 useEffect(()=>{
  const cards=Array.from(root.current!.querySelectorAll<HTMLElement>('.reel-card'));
  const bendRows=cards.map(card=>Array.from(card.querySelectorAll<SVGElement>('[data-bend-row]')));
  const labels=Array.from(root.current!.querySelectorAll<HTMLElement>('.reel-info'));
  const bar=root.current!.querySelector<HTMLElement>('.reel-progress i');
  const hover=cards.map(()=>({x:0,y:0,z:0,tx:0,ty:0,tz:0}));
  let currentIndex=0;
  const compact = matchMedia('(max-width: 760px)');
  const paint=(p:number)=>{
   const pitch = compact.matches ? 126 : 133;
   const drift = Math.tanh(velocity * .28);
   cards.forEach((card,i)=>{
    const o = i - p;
    const distance = Math.abs(o);
    const h = hover[i];
    const rows = bendRows[i];
    // Keep the outgoing image opaque under the difference-blended headline.
    const fade = compact.matches ? Math.max(0, 1 - distance * 1.4)
      : o < 0 ? 1 - MathUtils.smoothstep(distance, 1, 1.75)
      : Math.max(0, 1 - distance * .57);
    card.style.opacity = String(reduced.matches ? 1 : fade);
    card.style.pointerEvents = reduced.matches || distance < .62 ? 'auto' : 'none';
    card.style.zIndex = String(10 - Math.round(distance * 3));
    if (!fade && !reduced.matches) return;
    // Adjacent bands meet on the same curve, including while scrolling in reverse.
    const bow = reduced.matches ? 0 : 41 + 23 * Math.min(distance,1) + 25 * drift + 15 * h.x;
    const height = Number(rows[0]?.dataset.bendHeight);
    const offset = (t:number) => bow * (4 * t * (1 - t) - .5);
    rows.forEach((row,j)=>{
      const start = j / rows.length;
      const end = (j+1) / rows.length;
      const slope = (offset(end)-offset(start)) * rows.length / height;
      const x = offset(start) - slope * start * height;
      row.setAttribute('transform',`matrix(1 0 ${slope} 1 ${x} 0)`);
    });
    const x = Math.sin(o*.9) * (compact.matches ? -8 : -14);
    const depth = 22 - Math.pow(distance,1.4)*245 + h.z*28;
    card.style.transform = `translate(-50%, -50%) translateX(${x}%) translateY(${o*pitch}%) translateZ(${depth}px)
      rotateX(${o*6+drift*2-h.y*3}deg) rotateY(${-6+o*19+h.x*4}deg) rotateZ(${-1.4+o*6-drift}deg)`;
   });
   labels.forEach((label,i)=>{
    const distance=i-p;
    label.style.transform=`translateY(${distance*32}px)`;
    label.style.opacity=String(Math.max(0,1-Math.pow(Math.min(1,Math.abs(distance)*.85),2)));
   });
   if(bar)bar.style.transform=`scaleX(${(p+1)/collections.length})`;
   const index=Math.round(p);if(index!==currentIndex){currentIndex=index;setActive(index)}
  };
  let frame=0, target=0, value=0, velocity=0, last=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const tick=(now:number)=>{
   const dt = last ? Math.max(.001, Math.min((now - last) / 1000, .032)) : 1 / 60;
   last = now;
   // Follow the page directly. Only the tilt and bend need a short decay.
   const speed = (target - value) / dt;
   velocity += (speed - velocity) * (1 - Math.exp(-24 * dt));
   value = target;
   let hoverMoving=false;
   const blend=1-Math.exp(-11*dt);
   hover.forEach(h=>{for(const key of ['x','y','z'] as const){const goal=h[('t'+key) as 'tx'|'ty'|'tz'];h[key]+=(goal-h[key])*blend;if(Math.abs(goal-h[key])>.001)hoverMoving=true;else h[key]=goal}});
   if(!hoverMoving&&Math.abs(velocity)<.01){value=target;velocity=0;frame=0}else frame=requestAnimationFrame(tick);
   paint(Math.max(0,Math.min(collections.length-1,value)));
  };
  const update=()=>{
   if (!root.current) return;
   const r = root.current.getBoundingClientRect();
   const vh = window.innerHeight;
   const exit = Math.max(0, Math.min(1, (vh - r.bottom) / vh));
   const ease = exit * exit * (3 - 2 * exit);
   const lastCard = cards[cards.length - 1];
   lastCard.style.setProperty('--exit-offset', `${ease * vh * .19}px`);
   lastCard.style.setProperty('--exit-scale', String(1 - ease * .09));
   target = Math.max(0,Math.min(collections.length-1,-r.top/Math.max(1,r.height-vh)*(collections.length-1)));
   if(reduced.matches){value=target;velocity=0;paint(target);return}
   if(!frame){last=0;frame=requestAnimationFrame(tick)}
  };
  const wake=()=>{if(!frame){last=0;frame=requestAnimationFrame(tick)}};
  const cleanups=cards.map((card,i)=>{
   const move=(event:PointerEvent)=>{if(reduced.matches||event.pointerType!=='mouse')return;const r=card.getBoundingClientRect();hover[i].tx=Math.max(-1,Math.min(1,(event.clientX-r.left)/r.width*2-1));hover[i].ty=Math.max(-1,Math.min(1,(event.clientY-r.top)/r.height*2-1));hover[i].tz=1;wake()};
   const leave=()=>{hover[i].tx=hover[i].ty=hover[i].tz=0;wake()};
   card.addEventListener('pointermove',move,{passive:true});card.addEventListener('pointerleave',leave);card.addEventListener('pointercancel',leave);
   return()=>{card.removeEventListener('pointermove',move);card.removeEventListener('pointerleave',leave);card.removeEventListener('pointercancel',leave)};
  });
  update();value=target;paint(value);reduced.addEventListener('change',update);window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
  return()=>{reduced.removeEventListener("change",update);cleanups.forEach(cleanup=>cleanup());cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)};
 },[]);
 return <section className="reel-scroll" ref={root} aria-label="Scroll through collections"><div className="reel-viewport">
 <div className="reel-intro"><span className="eyebrow">SELECTED PROJECTS</span><div className="reel-title-spacer" aria-hidden="true"/></div>
 <ReelTitle/>
 <StudioDoor enter={e=>navigate(e,"/play")}/>
 <nav className="reel-directory" aria-label="Selected work">
  {collections.map((project,index)=>
   <button key={project.slug} type="button" aria-current={active===index?'true':undefined} onClick={()=>selectProject(index)}>
    <span>{project.number}</span>{project.title}
   </button>
  )}
 </nav>
 <div className="reel-stage">{collections.map((c,i)=>{const offset=i-progress;return <a key={c.slug} className="reel-card" href={collectionHref(c.slug)} onClick={e=>navigate(e,collectionHref(c.slug))} aria-label={`Explore ${c.title}`} style={{transform:`translate(-50%, -50%) translateX(${Math.sin(offset*.9)*-32}%) translateY(${offset*118}%) translateZ(${28-Math.pow(Math.abs(offset),1.4)*285}px) rotateX(${offset*7}deg) rotateY(${-5+offset*24}deg) rotateZ(${-1+offset*8}deg)`,opacity:Math.max(.28,1-Math.abs(offset)*.23),zIndex:10-Math.round(Math.abs(offset)*3)}} onFocus={event=>{
   if(event.currentTarget.matches(':focus-visible')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)selectProject(i);
  }}><div className="reel-cover" style={{viewTransitionName:`art-${c.slug}`}}>{c.slug==='floating-type'?<BendingCover src="/images/collection-01-cover.png" alt="Framia creative workflow canvas"/>:c.slug==='asciify'?<BendingCover src="/images/collection-02-cover.png" alt="Framia MCP — For any AI" ratio={3020/1593} trimTop={1600*11/3020}/>:c.slug==='framia'?<BendingCover src="/images/asciify-cover.png" alt="Advanced Layouts — graphic design composition"/>:c.slug==='particle-object'?<BendingCover src="/images/mark-website.png" alt="Mark — Keep what inspires you" ratio={1440/900}/>:<Preview slug={c.slug}/>}</div><div className="reel-card-foot"><span>{c.number} — {c.title}</span><span>Open ↗</span></div></a>})}</div>
 <div className="reel-info-window">{collections.map((c,i)=>{const offset=i-progress;return <div className="reel-info" key={c.slug} style={{transform:`translateY(${offset*32}px)`,visibility:i===active?'visible':'hidden',pointerEvents:i===active?'auto':'none'}} aria-hidden={i!==active}><span className="eyebrow">{c.category}</span><h2>{c.title}</h2><span className="reel-dash">—</span><p>{c.note}</p><a tabIndex={i===active?0:-1} href={collectionHref(c.slug)} onClick={e=>navigate(e,collectionHref(c.slug))} aria-label="View project"><span className="play-link-type" aria-hidden="true">{Array.from('View project').map((letter,j)=><span className="play-letter" key={j} style={{transitionDelay:`${j*12}ms`}}><span>{letter===' '?'\u00a0':letter}</span><span>{letter===' '?'\u00a0':letter}</span></span>)}</span><span className="play-link-arrow" aria-hidden="true">↗</span></a></div>})}</div>
 <div className="reel-blend-count" aria-label={`Collection ${active+1} of ${collections.length}`}><strong>{String(active+1).padStart(2,'0')}</strong><span>/ {String(collections.length).padStart(2,'0')}</span></div>
 <div className="reel-bottom"><span>SCROLL TO EXPLORE ↓</span><span className="reel-progress"><i style={{transform:`scaleX(${(progress+1)/collections.length})`}}/></span></div>
 </div></section>
}
function CollectionDetail({current,navigate}:{current:typeof collections[number];navigate:(e:React.MouseEvent<HTMLAnchorElement>,to:string)=>void}) {
 const [section,setSection]=useState('live');
 const container=useRef<HTMLDivElement>(null);
 const next=collections[(collections.indexOf(current)+1)%collections.length];
 const description=current.slug==='particle-object'?'A globe rebuilt from thousands of particles. Move your cursor to scatter its surface; the points spring back into place. Drag to explore another hemisphere.':current.slug==='floating-type'?'A continuous ribbon of words, suspended in space. Move across its surface to pull the letters out of shape, then watch them settle back into rhythm.':current.slug==='asciify'?'Photography translated into a field of characters. Explore the image with your cursor, change the alphabet, or adjust its scale to find a different reading.':'A familiar shape rebuilt from letters and symbols. Rotate the object and see how tiny characters describe its contours, light and depth.';
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setSection(entry.target.id)}, {rootMargin:'-20% 0px -45% 0px',threshold:0});
  container.current?.querySelectorAll('[data-detail-panel]').forEach(el=>observer.observe(el));
  return()=>observer.disconnect();
 },[current.slug]);
 const jump=(e:React.MouseEvent<HTMLAnchorElement>,id:string)=>{e.preventDefault();document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})};
 return <div className="project-detail" ref={container}>
 <div className="project-title"><span>SELECTED EXPERIMENT / {current.number}</span><h1>{current.title}</h1></div>
 <div className="project-layout">
 <aside className="project-facts"><div className="fact-about"><span>About</span><p>{description}</p></div><dl><div><dt>Collection</dt><dd>{current.category}</dd></div><div><dt>Interaction</dt><dd>{current.slug==='ascii-object'?'Drag & rotate':'Move & explore'}</dd></div><div><dt>Edition</dt><dd>2026 / {current.number}</dd></div></dl><a className="try-link" href="#live" onClick={e=>jump(e,'live')}>Play experiment ↗</a><p className="fact-foot">{current.note}</p></aside>
 <div className="project-media">
 <section id="live" data-detail-panel className="project-panel"><div className="panel-caption"><span><i/>01 / LIVE EXPERIMENT</span><span>{current.slug==='ascii-object'?'DRAG TO ROTATE':'MOVE YOUR CURSOR'}</span></div>
 <div className="detail-art" style={{viewTransitionName:`art-${current.slug}`}}>{current.slug==='particle-object'?<ParticleDemo/>:current.slug==='asciify'?<AsciiDemo/>:current.slug==='floating-type'?<div className="project-type"><Title3D/></div>:<AsciiObject src="/duck.glb" style={{height:'min(65vw,600px)',width:'100%'}} background="#f4f0e8" colored={false} color="#8b7052" cellSize={6} orbit zoom={false} autoRotate/>}</div>
 </section>
 <div className="chapter-break"><span>LOOK A LITTLE CLOSER / 02</span><p>{current.slug==='floating-type'?<>Form in <em>motion.</em></>:current.slug==='asciify'?<>An image.<br/>A thousand <em>characters.</em></>:current.slug==='particle-object'?<>A world<br/>in <em>motion.</em></>:<>A shape made<br/>of <em>symbols.</em></>}</p></div>
 <section id="study" data-detail-panel className="project-panel"><div className="panel-caption"><span>02 / {current.slug==='floating-type'?'TYPE STUDY':'ANOTHER PERSPECTIVE'}</span><span>DETAILS</span></div>
 {current.slug==='particle-object'?<ParticleObject color="#e0e2e5" src="/particle-globe.glb" style={{height:480,width:'100%'}} count={6000} size={1.4} background="#0c0b09" swirl={1.2} orbit zoom={false} drift={.12} floatIntensity={.3} autoRotate/>:current.slug==='floating-type'?<div className="type-specimen"><span>NEUE MONTREAL / REGULAR</span><p>See things<br/><em>differently.</em></p><div><span>Aa Bb Cc</span><span>Form in motion. ↗</span></div></div>:current.slug==='asciify'?<Asciify className="project-ascii-study" baseStrength={1} charset="blocks" scale={2} backgroundOpacity={0}><img crossOrigin="anonymous" src="/images/journal-archive.jpg" alt="Scrapbook rendered as a full field of block characters"/></Asciify>:<AsciiObject src="/duck.glb" style={{height:'min(65vw,600px)',width:'100%'}} background="#f3f3f3" ascii={false} orbit zoom={false} autoRotate/>}
 <p className="study-note">{current.slug==='particle-object'?'A silver tone reveals the density and motion of the surface.':current.slug==='floating-type'?'The same words, at rest. A closer look at the type behind the motion.':current.slug==='asciify'?'A different alphabet. The full photograph rendered in blocks.':'Before the characters. The original form, available to turn and explore.'}</p>
 </section>
 <section id="closeup" data-detail-panel className="project-panel"><div className="panel-caption"><span>03 / UP CLOSE</span><span>TEXTURE & FORM</span></div><div className={`macro-pair macro-${current.slug}`}>
 {current.slug==='particle-object'?<><ParticleObject color="#e0e2e5" src="/particle-globe.glb" style={{height:'100%',width:'100%'}} count={4500} size={1.4} scale={4} background="#0c0b09" orbit zoom={false}/><div className="symbol-macro"><p>· · ·<br/> · · </p><small>POINTS IN SPACE</small></div></>:current.slug==='floating-type'?<><div className="glyph-macro"><span>g</span><small>01 / THE CURVE</small></div><div className="glyph-macro outline-glyph"><span>&</span><small>02 / THE COUNTERFORM</small></div></>:current.slug==='asciify'?<><div className="photo-macro"><img src="/images/journal-archive.jpg" alt="Close-up of the scrapbook"/></div><Asciify className="macro-ascii" baseStrength={1} scale={3} charset="ascii" backgroundOpacity={0}><img crossOrigin="anonymous" src="/images/journal-archive.jpg" alt="Matching close-up translated into ASCII characters"/></Asciify></>:<><div className="duck-macro"><AsciiObject src="/duck.glb" style={{height:'100%',width:'100%'}} scale={4.2} cellSize={9} background="#f4f0e8" color="#8b7052" colored={false} orbit zoom={false}/></div><div className="symbol-macro"><p>@%#*<br/>+=:.</p><small>THE BUILDING BLOCKS</small></div></>}
 </div><p className="study-note">{current.slug==='particle-object'?'Individual points scatter and return to their place on the globe.':current.slug==='floating-type'?'Curves, counters and negative space. Small details give each letter its character.':current.slug==='asciify'?'One crop, two readings. The photograph and its character texture, side by side.':'Move closer to the surface. The symbols become visible, and the silhouette becomes a texture.'}</p></section>
 <section id="next" data-detail-panel className="project-next"><span>UP NEXT / {next.number}</span><a href={collectionHref(next.slug)} onClick={e=>navigate(e,collectionHref(next.slug))}><h2>{next.title} <span>↗</span></h2><p>{next.note}</p></a><a className="back-index" href="/" onClick={e=>navigate(e,'/')}>Back to all collections</a></section>
 </div>
 <nav className="project-index" aria-label="Jump to a section">{[{id:'live',label:'Live experiment'},{id:'study',label:'Detail study'},{id:'closeup',label:'Close-up'},{id:'next',label:'Next collection'}].map((item,i)=><a key={item.id} href={`#${item.id}`} onClick={e=>jump(e,item.id)} aria-label={item.label} aria-current={section===item.id?'location':undefined}><span className="index-rule" aria-hidden="true"/><span className="index-tooltip">{item.label}</span><span className={`index-tile tile-${current.slug} tile-${i}`}>{i===0?<div className="mini-scene"><Preview slug={current.slug}/></div>:i===1?(current.slug==='floating-type'?<span className="mini-type">See things<br/>differently.</span>:current.slug==='asciify'?<img src="/images/journal-archive.jpg" alt=""/>:<div className="mini-scene"><AsciiObject src={current.slug==='particle-object'?'/globe.glb':'/duck.glb'} ascii={false} style={{height:'100%',width:'100%'}} orbit={false}/></div>):i===2?<span className="mini-glyph">{current.slug==='floating-type'?'g&':current.slug==='particle-object'?'···':'@#'}</span>:<span>→</span>}</span><span className="index-name">{String(i+1).padStart(2,'0')}</span></a>)}</nav>
 </div></div>
}
function App(){
 const scroll = useRef<Lenis | null>(null);
 useEffect(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const syncMotion = () => {
   scroll.current?.destroy();
   scroll.current = reduced.matches ? null : new Lenis({
    autoRaf: true,
    lerp: .22,
    allowNestedScroll: true,
   });
  };
  syncMotion();
  reduced.addEventListener('change', syncMotion);
  // Release wheel inertia before the browser handles a same-page link.
  const onLink = (event: MouseEvent) => {
   if (event.target instanceof Element && event.target.closest('a[href^="#"]')) scroll.current?.reset();
  };
  document.addEventListener('click', onLink, true);
  return () => {
   document.removeEventListener('click', onLink, true);
   reduced.removeEventListener('change', syncMotion);
   scroll.current?.destroy();
   scroll.current = null;
  };
 }, []);
 const [path,setPath]=useState(window.location.pathname);
 useEffect(()=>{
  const previous=history.scrollRestoration;
  history.scrollRestoration='manual';
  const restore=(event:PopStateEvent)=>{
   flushSync(()=>setPath(location.pathname));
   const anchor = document.getElementById(location.hash.slice(1));
   if (anchor) anchor.scrollIntoView({behavior: 'instant'});
   else window.scrollTo({top:event.state?.scrollY??0,behavior:'instant'});
   scroll.current?.reset();
  };
  window.addEventListener('popstate',restore);
  return()=>{
   window.removeEventListener('popstate',restore);
   history.scrollRestoration=previous;
  };
 },[]);
 const navigate=(e:React.MouseEvent<HTMLAnchorElement>,to:string)=>{
  if(to.startsWith('http')||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();
  const scrollY=window.scrollY;
  const update=()=>{
   history.replaceState({...history.state,scrollY},'');
   history.pushState({},'',to);
   flushSync(()=>setPath(to));
   window.scrollTo({top:0,behavior:'instant'});
   scroll.current?.reset();
  };
  if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   document.startViewTransition(update);
  }else update();
 };
 const current=allCollections.find(c=>path===`/collections/${c.slug}`);
 const section = path === '/play' ? 'Play' : path === '/about' ? 'About' : 'Project';
 useEffect(() => { document.title = (current?.title ?? section) + ' — Fun & Play'; }, [current, section]);
 const shell = current ? 'collection-page detail-' + current.slug : section === 'Project' ? 'collection-home' : 'studio-page';
 return <main className={shell}>
 <header className="masthead">
  <BrandRing onHome={e=>navigate(e,'/')}/>
  <nav className="studio-nav" aria-label="Main">
   {['Project', 'Play', 'About'].map(label => {
    const href = label === 'Project' ? '/' : '/' + label.toLowerCase();
    return <a key={label} href={href} aria-current={section === label ? 'page' : undefined}
      onClick={event => navigate(event, href)}>{label}</a>;
   })}
  </nav>
 </header>
 {section === 'Play' ? <Studio/> : section === 'About' ? <About/> : !current ? <>
 <CollectionReel navigate={navigate} scroll={scroll}/>
 <TypeDrop/>
 </>:<>
 {current.slug==='enter'?<EnterCase/>:current.slug==='opus-clip'?<OpusCase/>:current.slug==='particle-object'?<MarkCase/>:current.slug==='floating-type'?<NodeCanvasCase/>:(current.slug==='framia'||current.slug==='asciify')?<FramiaExperience/>:<CollectionDetail key={current.slug} current={current} navigate={navigate}/>}
 </>}
 {current && <PortfolioTrail slug={current.slug==='framia'?'asciify':current.slug} navigate={navigate}/>}
 {section !== 'Play' && <footer><a href="/" onClick={e=>navigate(e,'/')}>Fun &amp; Play</a>{current ? <button type="button" className="project-top" onClick={()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}>Back to top</button> : <p>Made for a moment of curiosity.</p>}<span className="footer-year">2026</span></footer>}
 </main>
}
if (window.location.pathname === '/collections/ascii-object') {
 history.replaceState(history.state, '', collectionHref('floating-type') + window.location.search + '#asset-library');
}
if (window.location.pathname === '/collections/vibe-coding') {
 history.replaceState(history.state, '', collectionHref('enter') + location.search + location.hash);
}
createRoot(document.getElementById('root')!).render(<App/>);
