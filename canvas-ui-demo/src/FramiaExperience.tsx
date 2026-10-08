import React, { useEffect, useRef, useState } from 'react';
import './framia-experience.css';

const studies = ['FORM', '∞', 'PLAY', '↗', 'Aa', 'FRAME', '✳', 'IDEA'];

export function FramiaExperience() {
 const [client,setClient] = useState('Cursor');
 const [step,setStep] = useState(0);
 const steps = [
  {title:'Download.',text:'Describe what you want to make. A scene, a story, or a new direction.',sample:'Create a visual world for a new idea.'},
  {title:'Install.',text:'Explore variations in composition, color and material.',sample:'Make it warmer. Try a different point of view.'},
  {title:'Invoke.',text:'Bring the pieces together and refine the final composition.',sample:'Arrange the selected visuals into one collection.'},
 ];
 const [activeSection,setActiveSection] = useState(0);
 const root = useRef<HTMLDivElement>(null);
 useEffect(() => {
  const node = root.current!;
  const scene = node.querySelector<HTMLElement>('.fm-scene')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  const paint = () => {
   frame = 0;
   const sections = Array.from(node.querySelectorAll<HTMLElement>('[data-motion-section]'));
   let active = 0;
   sections.forEach((section,i) => {
    const rect = section.getBoundingClientRect();
    const p = Math.max(0,Math.min(1,-rect.top / Math.max(1,section.offsetHeight-innerHeight)));
    section.style.setProperty('--p', String(reduced.matches ? 1 : p));
    if(rect.top < innerHeight*.5) active = i;
    if(section.id==='fm-2' && rect.top<=0 && rect.bottom>=innerHeight && !reduced.matches && innerWidth>650) setStep(Math.min(2,Math.floor(p*3)));
    if(section.id==='fm-3') {
     const q = reduced.matches || innerWidth<=650 ? 1 : p;
     const clamp=(v:number)=>Math.max(0,Math.min(1,v));
     section.style.setProperty('--send',String(clamp((q-.18)/.18)));
     section.style.setProperty('--generate',String(clamp((q-.42)/.23)));
     section.style.setProperty('--result',String(clamp((q-.68)/.22)));
     const pointer=section.querySelector<HTMLElement>('.fm-demo-pointer');
     if(pointer){const x=q<.3?15+q/.3*17:q<.65?32+(q-.3)/.35*22:54+(q-.65)/.35*32;pointer.style.left=x+'%';pointer.style.top=(q<.3?66-q/.3*9:57)+'%';}
    }
    if(section.id==='fm-4') {
     const compact = reduced.matches || innerWidth<=650;
     const t = Math.max(0,Math.min(1,(p-.2)/.55));
     const reveal=t*t*(3-2*t);
     const grid=section.querySelector<HTMLElement>('.fm-gallery-grid')!;
     const width=grid.clientWidth;
     section.querySelectorAll<HTMLElement>('.fm-gallery-grid .fm-art').forEach((card,j)=>{
      if(compact){card.style.transform='';card.style.opacity='';return;}
      const angle=j*2.39996;
      const x=(j===0?-.16:Math.cos(angle)*(.24+(j%3)*.08))*width*reveal;
      const y=(j===0?-.04:Math.sin(angle)*(.2+(j%3)*.08))*grid.clientHeight*reveal;
      const z=(j===0?90:Math.sin(j*1.8)*150)*reveal;
      const initialScale=Math.min(width*.88/card.offsetWidth,grid.clientHeight*.85/card.offsetHeight);
      const scale=j===0?initialScale+(1-initialScale)*reveal:.55+reveal*.45;
      card.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) scale(${scale})`;
      card.style.opacity=String(j===0?1:Math.max(0,(reveal-.12)/.88));
      card.style.zIndex=String(j===0?20:Math.round(z)+160);
     });
    }
   });
   setActiveSection(active);
   const distance = Math.max(1, scene.offsetHeight - innerHeight);
   const progress = Math.max(0, Math.min(1, -scene.getBoundingClientRect().top / distance));
   node.style.setProperty('--fm-exit', String(reduced.matches ? 0 : Math.max(0, (progress - .3) / .7)));
  };
  const update = () => { if (!frame) frame = requestAnimationFrame(paint); };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  paint();
  return () => { cancelAnimationFrame(frame); removeEventListener('scroll', update); removeEventListener('resize', update); };
 }, []);
 return <div className="fm-experience" ref={root}>
  <section data-motion-section id="fm-0" className="fm-scene" aria-label="Framia motion study">
   <div className="fm-stage">
    <div className="fm-orbit" aria-hidden="true">{studies.map((label, i) => <div className="fm-slot" key={label} style={{'--angle': `${i * 45}deg`, '--order': i} as React.CSSProperties}><div className="fm-counter"><div className={`fm-art fm-art-${i}`}><span>{label}</span><small>VISUAL STUDY / 0{i + 1}</small></div></div></div>)}</div>
    <div className="fm-heading"><h1><span>Framia MCP</span><span className="fm-symbol" aria-label="Creative connection">✳</span><span>FOR ANY AI</span></h1></div>
    <div className="fm-actions"><a href="#fm-1">Explore the motion <span>↓</span></a><span>Independent motion study / 05</span></div>
    <div className="fm-caption">SCROLL TO EXPLORE <span>↓</span></div>
   </div>
  </section>
  <nav className="fm-nav" aria-label="Page sections">{['Opening','Install','Tutorial','Canvas','Gallery','Closing'].map((label,i)=><a key={label} aria-current={activeSection===i?'step':undefined} href={`#fm-${i}`} aria-label={label}><span>0{i+1}</span><b>{label}</b></a>)}</nav>
  <section data-motion-section id="fm-1" className="fm-chapter fm-install"><div className="fm-chapter-stage">
   <div className="fm-section-label">02 / CONNECT</div>
   <div className="fm-chapter-heading"><h2>Your tools.<br/>One creative space.</h2><p>Choose a client to preview the connection flow.</p></div>
   <div className="fm-install-grid"><div className="fm-client-list" role="group" aria-label="Choose client">{['Cursor','Claude','ChatGPT'].map(name=><button key={name} aria-pressed={client===name} onClick={()=>setClient(name)}>{name}<span>↗</span></button>)}</div><div className="fm-setup"><span className="fm-section-label">CONNECT WITH {client.toUpperCase()}</span><div className="fm-connect-art"><span>{client.slice(0,1)}</span><i>········</i><span>✳</span></div><h3>A connection to possibility.</h3><p>Open your client settings, add the Framia integration, then start a conversation.</p><div className="fm-draft-label">Installation preview — setup details coming soon</div></div></div>
  </div></section>
  <section data-motion-section id="fm-2" className="fm-chapter fm-tutorial"><div className="fm-chapter-stage">
   <div className="fm-section-label">03 / HOW IT WORKS</div><div className="fm-chapter-heading"><h2>From a thought<br/>to a first draft.</h2><p>Three steps. Room for endless possibilities.</p></div>
   <div className="fm-tutorial-grid"><div className="fm-step-list">{steps.map((item,i)=><button key={item.title} aria-pressed={step===i} onClick={()=>{setStep(i);const section=document.getElementById('fm-2');if(section&&innerWidth>650&&!matchMedia('(prefers-reduced-motion: reduce)').matches)window.scrollTo({top:scrollY+section.getBoundingClientRect().top+(section.offsetHeight-innerHeight)*(i+.2)/3,behavior:'smooth'});}}><small>0{i+1}</small><span>{item.title}</span><b>↗</b></button>)}</div><div className="fm-tutorial-demo" key={step}><div className={`fm-art fm-art-${[4,0,6][step]}`}><span>{['Aa','↗','✳'][step]}</span></div><div className="fm-prompt"><span>YOU</span>{steps[step].sample}</div><p>{steps[step].text}</p></div></div>
  </div></section>
  <section data-motion-section id="fm-3" className="fm-chapter fm-showcase"><div className="fm-chapter-stage">
   <div className="fm-section-label">04 / FROM CONVERSATION TO CANVAS</div><h2>An idea. A connection.<br/><em>A new possibility.</em></h2>
   <div className="fm-workflow" aria-label="Animated demonstration: Codex sends a prompt to Framia, which produces a visual result">
    <div className="fm-workflow-node fm-codex"><div className="fm-node-label">01 / CODEX</div><h3>What will you make?</h3><p>Create a visual world.<br/>Soft light. Bold shapes.</p><div className="fm-send-prompt">Send to Framia <span>↑</span></div></div>
    <div className="fm-workflow-wire fm-wire-one"><i/></div>
    <div className="fm-workflow-node fm-engine"><div className="fm-node-label">02 / FRAMIA</div><div className="fm-engine-mark">✳</div><span>Bringing your idea to life</span><div className="fm-process-bar"><i/></div></div>
    <div className="fm-workflow-wire fm-wire-two"><i/></div>
    <div className="fm-workflow-node fm-output"><div className="fm-node-label">03 / RESULT</div><div className="fm-result-art"><span>New<br/>perspectives.</span><i/></div><span>A first direction, ready to explore.</span></div>
    <div className="fm-demo-pointer" aria-hidden="true"><svg viewBox="0 0 28 34"><path d="M3 2 L24 21 L15 22 L12 31 Z" fill="white" stroke="#222" strokeWidth="1.5"/></svg><span>You</span></div>
   </div><p className="fm-demo-note">Scroll to follow the process · Interaction preview</p>
  </div></section>
  <section data-motion-section id="fm-4" className="fm-chapter fm-gallery"><div className="fm-chapter-stage">
   <div className="fm-section-label">05 / GALLERY</div><div className="fm-chapter-heading"><h2>Keep exploring.</h2><p>A collection of possibilities, waiting for your point of view.</p></div>
   <div className="fm-gallery-grid">{studies.map((label,i)=><div className={`fm-art fm-art-${i}${i===0?' fm-gallery-feature':''}`} key={label}>{i===0?<div className="fm-result-art"><span>New<br/>perspectives.</span><i/></div>:<><span>{label}</span><small>VISUAL STUDY / 0{i+1}</small></>}</div>)}</div>
   </div></section><section data-motion-section id="fm-5" className="fm-chapter fm-ending"><div className="fm-closing"><h3>Your next idea<br/>starts here.</h3><a href="#fm-1">Explore the setup <span>↗</span></a><a href="#fm-0">Back to the beginning ↑</a></div><div className="fm-placeholder-note">Independent motion study. Artwork and installation details are placeholders.</div>
  </section>
 </div>;
}
