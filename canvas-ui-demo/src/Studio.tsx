import {useEffect,useRef,useState} from 'react';
import { Journal } from './Journal';
import { ParticleObject } from './components/canvasui/ParticleObject';
import { AsciiObject } from './components/canvasui/AsciiObject';
import { mountStudio,objects,type Item } from './studioScene';
import { deskPhysics,type Layout } from './deskPhysics';
import './studio.css';

function Robot(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current!;
    const scene=mountStudio(canvas,true,()=>{},()=>{});
    const button=canvas.closest('button,a')!;
    const start=()=>scene?.react(true), end=()=>scene?.react(false);
    const cycle=()=>scene?.cycleMood();
    button.addEventListener('click',cycle);
    button.addEventListener('pointerenter',start);
    button.addEventListener('focus',start);
    button.addEventListener('blur',end);
    button.addEventListener('pointerleave',end);
    return ()=>{
      button.removeEventListener('click',cycle);
      button.removeEventListener('pointerenter',start);
      button.removeEventListener('focus',start);
      button.removeEventListener('blur',end);
      button.removeEventListener('pointerleave',end);
      scene?.dispose();
    };
  },[]);
  return <div className="little-bot" aria-hidden="true">
    <canvas ref={ref}/>
  </div>;
}

export function StudioDoor({enter}:{enter:React.MouseEventHandler<HTMLAnchorElement>}){
  return <a className="studio-door" aria-label="Open Play" href="/play" onClick={enter}>
    <Robot/>
  </a>
}

function playLoop(){
  const audio=new AudioContext();
  let step=0;
  function note(){
    const voice=audio.createOscillator(), level=audio.createGain();
    const t=audio.currentTime;
    voice.frequency.value=[220,330,440,493.88,392,330,293.66,196,246.94,330,392,440,330,293.66,246.94,196][step++%16];
    level.gain.setValueAtTime(0,t);
    level.gain.linearRampToValueAtTime(.045,t+.045);
    level.gain.exponentialRampToValueAtTime(.0001,t+1.45);
    voice.connect(level).connect(audio.destination);
    voice.start();voice.stop(t+1.5);
  }
  note();
  const timer=setInterval(note,395);
  return ()=>{clearInterval(timer);void audio.close()};
}

const labels={Journal:'Scrapbook',Computer:'ASCII duck',TV:'Motion reel',Globe:'Particle globe',Lamp:'Lights',Headphones:'Music'};
function MotionReel(){
  const [index,set]=useState(0);
  return <div className="room-gallery">
    <video controls autoPlay muted loop playsInline src={index?'/videos/node-image-demo.mp4':'/videos/node-video-demo.mp4'}/>
    <button onClick={()=>set(1-index)}>Next clip · {index+1} / 2 →</button>
  </div>
}

function Desk({choose,layout,onMove}:{layout:Layout;onMove:()=>void;choose:(item:Item)=>void}){
  const desk=useRef<HTMLDivElement>(null);
  useEffect(()=>deskPhysics(desk.current!,layout,onMove),[layout]);
  return <div className="play-desk" ref={desk}>
    <h1>Play<span>.</span></h1>
    <button className="desk-book" onClick={()=>choose('Journal')}>
      <img src="/images/journal-archive.jpg" alt=""/>
      <span>Scrapbook</span>
    </button>
    <button className="desk-film" onClick={()=>choose('TV')}>
      <i/><span>Motion reel</span>
    </button>
    <button className="desk-world" onClick={()=>choose('Globe')}>
      <i/><span>Particle globe</span>
    </button>
    <button className="desk-duck" onClick={()=>choose('Computer')}>
      <AsciiObject src="/duck.glb" style={{width:'100%',height:'100%',pointerEvents:'none'}} background="" color="#343630" colored={false} cellSize={4} orbit={false} zoom={false}/>
      <span>ASCII duck</span>
    </button>
    <button className="desk-room" aria-label="Change robot expression"><Robot/></button>
  </div>
}

function Preferences({night,music,choose}:{night:boolean;music:boolean;choose:(item:Item)=>void}){
  return <div className="play-settings" role="group" aria-label="Studio settings">
    <button role="switch" aria-checked={music} onClick={()=>choose('Headphones')}>Music<i/></button>
    <button role="switch" aria-checked={night} onClick={()=>choose('Lamp')}>Night mode<i/></button>
  </div>
}

export function Studio(){
  const layout=useRef<Layout>({});
  const [moved,setMoved]=useState(false);
  const [room,setRoom]=useState(false);
  const ref=useRef<HTMLCanvasElement>(null);
  const scene=useRef<ReturnType<typeof mountStudio>>(undefined);
  const stop=useRef<()=>void>(undefined);
  const [night,setNight]=useState(false),[music,setMusic]=useState(false);
  const [panel,setPanel]=useState<Item|null>(null), [over,setOver]=useState<Item|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const opening=useRef(0);
  function choose(item:Item){
    if(opening.current)return;
    if(item==='Lamp'){scene.current?.lamp();setNight(n=>!n);return}
    if(item==='Headphones'){
      if(stop.current){stop.current();stop.current=undefined}else stop.current=playLoop();
      setMusic(!!stop.current);return;
    }
    if(!room){setPanel(item);return}
    scene.current?.focus(item);
    opening.current=window.setTimeout(()=>{
      opening.current=0;
      setPanel(item);
    },matchMedia('(prefers-reduced-motion: reduce)').matches?0:320);
  }
  useEffect(()=>{
    if(!room||panel)return;
    const instance=mountStudio(ref.current!,false,choose,setOver);
    scene.current=instance;
    if(night)instance?.lamp();
    return ()=>{instance?.dispose();scene.current=undefined;};
  },[room,panel]);
  useEffect(()=>{
    return ()=>{clearTimeout(opening.current);stop.current?.()};
  },[]);
  useEffect(()=>{if(panel)dialog.current?.showModal()},[panel]);
  return <section className={'room'+(night?' night':'')}>
    {!room ? !panel && <Desk layout={layout.current} onMove={()=>setMoved(true)} choose={choose}/> : <>
    <header><h1>Play<span>.</span></h1></header>
    <div className="scene-host">
      <canvas className="room-view" ref={ref} aria-hidden="true" />
    </div>
    <div className="room-actions">
      {objects.filter(item=>item!=='Headphones'&&item!=='Lamp').map((item,i)=><button key={item} data-hover={item===over}
        onMouseEnter={()=>scene.current?.highlight(item)} onMouseLeave={()=>scene.current?.highlight(null)}
        onClick={()=>choose(item)}><small aria-hidden="true">{String(i+1).padStart(2,"0")}</small>{labels[item]}</button>)}
    </div>
    </>}
    <div className="play-views" role="group" aria-label="Play view">
      {['Desk','3D'].map(view=><button key={view} aria-pressed={room===(view==='3D')}
        onClick={()=>{if(!opening.current){setOver(null);setRoom(view==='3D')}}}>{view}</button>)}
    {!room && moved && <button className="reset-desk" onClick={()=>{layout.current={};setMoved(false)}}>↺ Reset</button>}
    </div>
    <Preferences night={night} music={music} choose={choose}/>
    <dialog ref={dialog} className="room-detail" aria-label={panel?labels[panel]:undefined}
      onClose={()=>{scene.current?.focus(null);setPanel(null);setOver(null)}}>
      <button className="room-back" onClick={()=>dialog.current?.close()}>← Play</button>
      {panel==='Journal'?<Journal/>:panel&&<>
        <h2>{labels[panel]}</h2>
        {panel==='TV'?<MotionReel/>:
          panel==='Computer'?<div className="room-duck"><AsciiObject src="/duck.glb" style={{height:'70svh',width:'100%'}} background="#191919" colored orbit zoom={false} autoRotate/></div>:
          <ParticleObject src="/particle-globe.glb" style={{height:'70svh',width:'100%'}} count={6000} size={1.4} background="#fff" color="#252535" orbit zoom={false} autoRotate/>}
      </>}
    </dialog>
  </section>
}
