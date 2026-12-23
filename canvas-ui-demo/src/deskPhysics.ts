import Matter from 'matter-js';

const {Engine, Bodies, Body, Composite, Sleeping, Vector}=Matter;
export type Layout = Record<string,{x:number;y:number}>;
const frameMs=1000/60;

export function deskPhysics(desk:HTMLElement, layout:Layout, onMove:()=>void){
  const buttons=Array.from(desk.querySelectorAll('button'));
  const engine=Engine.create({enableSleeping:true,positionIterations:8});
  engine.gravity.y=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let width=0,height=0,frame=0,last=0;
  let drag:{id:number;index:number;start:Matter.Vector;origin:Matter.Vector;target:Matter.Vector;moved:boolean}|undefined;
  let suppress:HTMLButtonElement|undefined;
  let pieces:ReturnType<typeof build>=[];
  function build(){
    return buttons.map(button=>{
      const w=button.offsetWidth,h=button.offsetHeight;
      const origin={x:button.offsetLeft+w/2,y:button.offsetTop+h/2};
      const saved=layout[button.className];
      const position=saved?{x:saved.x*width,y:saved.y*height}:origin;
      // Reserve a little space for captions. Keep text upright after impacts.
      const body=Bodies.rectangle(position.x,position.y,w*.94,h+19,{
        restitution:.43,frictionAir:.086,friction:.12,inertia:Infinity,
        chamfer:{radius:Math.min(w,h)*.18},sleepThreshold:22,
      });
      return {body,button,origin,w,h};
    });
  }
  function paint(){
    for(const {body,button,origin} of pieces){
      const {x,y}=body.position;
      button.style.translate=(x-origin.x)+'px '+(y-origin.y)+'px';
      button.style.setProperty('--lean',(reduced.matches?0:Math.max(-7,Math.min(7,body.velocity.x*.47)))+'deg');
      layout[button.className]={x:x/width,y:y/height};
    }
  }
  function tick(now:number){
    frame=0;
    const dt=Math.max(4,Math.min(frameMs,now-last));
    last=now;
    const held=drag?.moved?pieces[drag.index].body:null;
    if(held&&drag){
      const delta=Vector.sub(drag.target,held.position);
      Body.setVelocity(held,Vector.mult(delta,Math.min(.83*frameMs/dt,36/Math.max(1,Vector.magnitude(delta)))));
    }
    Engine.update(engine,dt);
    let moving=false;
    for(const {body,w,h} of pieces){
      const {x,y}=body.position;
      const nx=Math.max(w/2,Math.min(width-w/2,x));
      const ny=Math.max(h/2,Math.min(height-h/2-29,y));
      if(nx!==x||ny!==y){
        Body.setPosition(body,{x:nx,y:ny});
        Body.setVelocity(body,{x:body.velocity.x*(nx===x?1:-.38),y:body.velocity.y*(ny===y?1:-.38)});
      }
      if(body===held||body.speed>.09)moving=true;
      else Sleeping.set(body,true);
    }
    paint();
    if(moving)frame=requestAnimationFrame(tick);
  }
  function wake(){
    if(!frame){last=performance.now()-frameMs;frame=requestAnimationFrame(tick)}
  }
  function reset(){
    cancelAnimationFrame(frame);frame=0;
    drag=undefined;
    Composite.clear(engine.world,false);
    Engine.clear(engine);
    width=desk.clientWidth;height=desk.clientHeight;
    pieces=build();
    Composite.add(engine.world,pieces.map(p=>p.body));
    buttons.forEach(b=>{delete b.dataset.held;b.style.removeProperty('translate');b.style.removeProperty('--lean')});
    if(Object.keys(layout).length)wake();
  }
  function down(e:PointerEvent){
    const button=(e.target as Element).closest('button');
    if(!button||e.button!==0||!e.isPrimary||drag)return;
    suppress=undefined;
    const index=buttons.indexOf(button);
    const origin={...pieces[index].body.position};
    drag={index,id:e.pointerId,start:{x:e.clientX,y:e.clientY},origin,target:origin,moved:false};
    button.setPointerCapture(e.pointerId);
  }
  function move(e:PointerEvent){
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.start.x,dy=e.clientY-drag.start.y;
    const {button,body,w,h}=pieces[drag.index];
    if(!drag.moved){
      if(Math.hypot(dx,dy)<6)return;
      drag.moved=true;
      button.dataset.held='true';
      suppress=button;
      onMove();
    }
    drag.target={x:Math.max(w/2,Math.min(width-w/2,drag.origin.x+dx)),
      y:Math.max(h/2,Math.min(height-h/2-29,drag.origin.y+dy))};
    Sleeping.set(body,false);
    wake();
  }
  function up(e:PointerEvent){
    if(!drag||drag.id!==e.pointerId)return;
    const {body,button}=pieces[drag.index];
    delete button.dataset.held;
    if(drag.moved){
      const velocity=body.velocity;
      const speed=Vector.magnitude(velocity);
      Body.setVelocity(body,Vector.mult(velocity,reduced.matches||e.type==='pointercancel'?0:Math.min(1,14/Math.max(1,speed))));
      wake();
    }
    drag=undefined;
  }
  function click(e:MouseEvent){
    if(e.detail&&suppress?.contains(e.target as Node)){e.preventDefault();e.stopPropagation()}
    suppress=undefined;
  }
  const observer=new ResizeObserver(reset);
  observer.observe(desk);
  buttons.forEach(b=>observer.observe(b));
  const events=new AbortController();
  const options={signal:events.signal};
  desk.addEventListener('pointerdown',down,options);
  desk.addEventListener('pointermove',move,options);
  desk.addEventListener('pointerup',up,options);
  desk.addEventListener('lostpointercapture',up,options);
  desk.addEventListener('pointercancel',up,options);
  desk.addEventListener('click',click,{...options,capture:true});
  desk.addEventListener('dragstart',e=>e.preventDefault(),options);
  reset();
  return ()=>{
    events.abort();observer.disconnect();cancelAnimationFrame(frame);
    Composite.clear(engine.world,false);Engine.clear(engine);
  };
}
