import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const objects = ['Journal','Computer','TV','Globe','Headphones','Lamp'] as const;
export type Item = typeof objects[number];
type XYZ = [number,number,number];

type Mood='idle'|'busy'|'sleep';
export function mountStudio(canvas:HTMLCanvasElement, mini:boolean, choose:(item:Item)=>void, hover:(item:Item|null)=>void) {
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true});
  if(!context) return;
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=!mini;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-1,1,1,-1,.1,80);
  const sky=new T.HemisphereLight(0xfffdf9,0xdbd4c9,1.84);
  const sun=new T.DirectionalLight(0xfff6e9,1.72);
  sun.position.set(-3,9,6);
  sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:26});
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.normalBias=.013;
  sun.shadow.radius=5;
  const warm=new T.PointLight(0xffa443,0,6);
  warm.position.set(-2.23,3.42,-.42);
  scene.add(sky,sun,warm);
  const cream=0xfbf8ec, ink=0x272924, orange=0xee5825, wood=0xe5d2b9, mint=0x91afa6, blue=0x566b7a;
  const materials=new Map<number,T.MeshStandardMaterial>();
  const targets=new Map<Item,T.Group>();
  function group(parent:T.Object3D,x:number,y:number,z:number,item?:Item){
    const g=new T.Group();
    g.position.set(x,y,z);
    parent.add(g);
    if(item){g.userData.item=item; targets.set(item,g)}
    return g;
  }
  function mesh(parent:T.Object3D,shape:T.BufferGeometry,color:number,x:number,y:number,z:number){
    if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.65}));
    const m=new T.Mesh(shape,materials.get(color)!);
    m.position.set(x,y,z);
    m.castShadow=m.receiveShadow=true;
    parent.add(m);
    return m;
  }
  function box(p:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number,r=0){
    return mesh(p,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),c,x,y,z);
  }
  function cylinder(p:T.Object3D,c:number,x:number,y:number,z:number,r:number,h:number,top=r){
    return mesh(p,new T.CylinderGeometry(top,r,h,32),c,x,y,z);
  }
  function ball(p:T.Object3D,c:number,x:number,y:number,z:number,r:number){
    return mesh(p,new T.SphereGeometry(r,32,20),c,x,y,z);
  }
  function tube(p:T.Object3D,c:number,r:number,...points:XYZ[]){
    return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),32,r,8),c,0,0,0);
  }

  // A swivel head on a separate weighted base. Keep the keys fixed as it turns.
  const pc=group(scene,0,mini?0:1.76,mini?0:-1.14,'Computer');
  const porcelain=0xf5f3ed, trim=0xa9aaa3, glass=0x111817;
  const head=group(pc,0,1.02,0);
  box(pc,ink,0,.054,0,1.22,.1,.84,.048);
  box(pc,porcelain,0,.16,0,1.4,.24,.98,.115);
  cylinder(pc,trim,0,.31,0,.38,.18);
  box(head,porcelain,0,0,0,1.85,1.4,1.27,.34);
  box(head,trim,0,.02,.505,1.67,1.19,.42,.206);
  box(head,glass,0,.02,.525,1.6,1.13,.47,.232);
  materials.get(glass)!.roughness=.22;
  materials.get(porcelain)!.roughness=.36;
  const eyes=group(head,0,.102,.768);
  const glow=0xfff8dc;
  for(const side of [-1,1]){
    const ear=group(head,side*.918,.015,0);
    ear.rotation.z=-side*Math.PI/2;
    cylinder(ear,trim,0,0,0,.318,.093);
    cylinder(ear,porcelain,0,.062,0,.274,.096);
    cylinder(ear,orange,0,.116,0,.151,.026);
    mesh(eyes,new T.CapsuleGeometry(.063,.131,6,16),glow,side*.248,0,0);
  }
  const smile=tube(head,glow,.027,[-.118,-.154,.766],[0,-.216,.767],[.118,-.154,.766]);
  materials.get(glow)!.emissive.set(0xffefd0);
  const closed=group(head,0,.064,.768);
  for(const side of [-1,1]){
    const x=side*.248;
    tube(closed,glow,.024,[x-.091,.022,0],[x,-.018,0],[x+.091,.022,0]);
  }
  const yawn=mesh(head,new T.TorusGeometry(.066,.021,8,28),glow,0,-.18,.768);
  for(let i=0;i<5;i++)box(head,0x8a8982,(i-2)*.087,.699,-.035,.041,.012,.32,.006);
  cylinder(head,ink,-.48,.719,-.14,.086,.066);
  tube(head,trim,.024,[-.48,.74,-.14],[-.536,.866,-.145],[-.61,.985,-.15]);
  ball(head,orange,-.61,1,-.15,.101);
  materials.get(orange)!.roughness=.28;
  for(let i=0;i<4;i++)ball(pc,i===0?orange:trim,-.429+i*.084,.16,.486,.022);

  const maps=new Set<T.Texture>();
  const extras=new Set<T.Material>();
  let disposed=false;
  function surface(draw:(ctx:CanvasRenderingContext2D)=>void){
    const paper=document.createElement('canvas');
    paper.width=paper.height=512;
    draw(paper.getContext('2d')!);
    const tex=new T.CanvasTexture(paper);
    tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=4;
    maps.add(tex);
    return tex;
  }
  if(!mini){
    // Feathered contact shadows ground the small objects, even in lamplight.
    const shade=surface(ctx=>{
      const g=ctx.createRadialGradient(256,256,0,256,256,256);
      g.addColorStop(0,'#25170f');g.addColorStop(.56,'#25170f88');g.addColorStop(1,'#25170f00');
      ctx.fillStyle=g;ctx.fillRect(0,0,512,512);
    });
    function contact(x:number,y:number,z:number,w:number,d:number,opacity=.29){
      const mat=new T.MeshBasicMaterial({map:shade,transparent:true,opacity,depthWrite:false});
      extras.add(mat);
      const plane=new T.Mesh(new T.PlaneGeometry(w,d),mat);
      plane.position.set(x,y,z);plane.rotation.x=-Math.PI/2;
      plane.raycast=()=>{};
      scene.add(plane);
    }
    contact(0,-.38,0,11,7,.23);
    contact(0,1.764,-1.14,2.75,2.06);
    contact(-1.97,1.765,-.12,2.38,2.1);
    contact(1.32,1.764,-1.55,1.58,1.15);
    contact(-2.95,1.764,-1.49,1.6,1.5);
    contact(3,.049,.89,3.56,2.85,.46);
    contact(-3.4,.048,1.92,2,1.8);
    contact(-.63,.079,1.72,2.87,1.29,.5);
    contact(-2,.078,1.64,2.2,2.1);
    contact(-.96,.049,-1,8.65,5.4);
    contact(3.05,1.93,-1.68,1.94,1.5);
    const oak=surface(ctx=>{
      ctx.fillStyle='#e7c8a1';ctx.fillRect(0,0,512,512);
      for(let i=0;i<1450;i++){
        const y=Math.random()*512;
        ctx.strokeStyle=i%3?'#864e250b':'#ffffff20';
        ctx.beginPath();ctx.moveTo(0,y);
        ctx.bezierCurveTo(140,y+Math.sin(y*.07)*9,360,y-5,512,y);ctx.stroke();
      }
    });
    const base=box(scene,wood,0,-.19,0,8.6,.34,5.9,.086);
    base.material.map=oak;
    for(let j=0;j<14;j++){
      const plank=box(scene,0xf6eadd-j%3*0x030404,0,0,(j-6.5)*.41,8.5,.072,.408,.009);
      plank.material.map=oak;
    }
    box(scene,0xf3f0e9,0,2.65,-2.82,8.55,5.35,.2,.05);
    box(scene,0xeeeae1,-4.18,2.65,0,.2,5.35,5.8,.05);
    box(scene,cream,0,.16,-2.66,8.2,.24,.11);
    box(scene,cream,-4.03,.16,.04,.11,.24,5.55);
    const pane=box(scene,0xa4bcc5,-4.05,3.36,-.09,.1,3.17,3.69);
    pane.material.emissive.set(0x9fb6be);
    for(const z of [-1.97,-.09,1.79])box(scene,cream,-3.95,3.35,z,.16,3.33,.085);
    for(const y of [1.72,3.36,4.99])box(scene,cream,-3.95,y,-.09,.19,.105,3.96);
    box(scene,wood,-3.88,1.64,-.09,.44,.12,4.12);
    for(let i=0;i<6;i++)box(scene,cream,-3.84,4.91-i*.11,-.09,.19,.032,3.83).rotation.z=-.34;
    for(const z of [-1.45,1.28])cylinder(scene,0xb6aa93,-3.77,4.6,z,.012,.68);
    const clock=group(scene,2.89,4.43,-2.57);
    cylinder(clock,ink,0,0,0,.49,.14).rotation.x=Math.PI/2;
    cylinder(clock,cream,0,0,.071,.446,.03).rotation.x=Math.PI/2;
    for(let i=0;i<12;i++){
      const tick=group(clock,0,0,.095);
      tick.rotation.z=i*Math.PI/6;
      box(tick,ink,0,.385,0,.021,.065,.012);
    }
    const now=new Date();
    for(const [fraction,length] of [[now.getMinutes()/60,.34],[(now.getHours()+now.getMinutes()/60)/12,.23]]){
      const hand=group(clock,0,0,.11);
      hand.rotation.z=-fraction*Math.PI*2;
      box(hand,ink,0,length/2,0,.037,length,.025);
    }
    ball(clock,orange,0,0,.14,.036);
    // Workbench and keyboard.
    box(scene,wood,-.92,1.64,-.88,5.76,.24,3.04,.075);
    for(const x of [-3.46,1.6])for(const z of [-2.12,.35])box(scene,0x67432b,x,.78,z,.21,1.55,.21);
    box(pc,cream,0,.06,1.266,1.65,.12,.58,.055);
    for(let i=0;i<11;i++)for(let j=0;j<4;j++)
      box(pc,i===10&&j===3?orange:0xbcae98,(i-5)*.14,.145,1.08+j*.12,.123,.055,.101);
    ball(pc,cream,1.21,.08,1.22,.16).scale.set(1,.62,1.5);
    tube(pc,ink,.018,[1.2,.08,1.16],[1.17,.04,.49],[1.33,.04,-.25],[.82,.04,-.34]);
    const journal=group(scene,-1.97,1.78,-.055,'Journal');
    journal.rotation.y=.27;
    for(const y of [.02,.18])box(journal,0xb8c7cd,0,y,0,1.06,.055,1.41,.024);
    box(journal,0xfdfdfb,0,.1,0,1.02,.13,1.36);
    box(journal,0xa6bfc7,.53,.11,-.48,.25,.01,.13);
    const cover=mesh(journal,new T.PlaneGeometry(1.03,1.38),0xfffffe,0,.209,0);
    cover.rotation.x=-Math.PI/2;
    cover.material=cover.material.clone();
    extras.add(cover.material);
    const coverTexture=new T.TextureLoader().load('/images/journal-archive.jpg',()=>{if(!disposed)wake()});
    maps.add(coverTexture);
    coverTexture.colorSpace=T.SRGBColorSpace;
    cover.material.map=coverTexture;
    cover.material.color.multiplyScalar(1.12);
    const lamp=group(scene,-2.95,1.76,-1.49,'Lamp');
    cylinder(lamp,orange,0,.07,0,.44,.14);
    tube(lamp,ink,.05,[0,.08,0],[-.19,1.18,0],[.31,1.96,.25],[.68,2,.59]);
    cylinder(lamp,orange,.68,1.9,.59,.535,.55,.18).rotation.z=.26;
    ball(lamp,0xffdf78,.73,1.65,.59,.195);
    materials.get(0xffdf78)!.emissive.set(0xffb829);
    const globe=group(scene,3.05,1.93,-1.68,'Globe');
    box(scene,0x845a41,3.05,.98,-1.69,1.93,1.88,1.67,.055);
    for(const y of [.39,.98,1.57]){
      box(scene,wood,3.05,y,-.83,1.8,.53,.088);
      box(scene,ink,3.05,y,-.76,.48,.075,.089);
    }
    cylinder(globe,ink,0,.06,0,.42,.12);
    cylinder(globe,ink,0,.2,0,.045,.4);
    ball(globe,0x479dd4,0,1.08,0,.74);
    const axis=group(globe,0,1.08,0);
    axis.rotation.z=-.31;
    mesh(axis,new T.TorusGeometry(.81,.032,8,64),ink,0,0,0);
    for(let j=-1;j<=1;j++)
      mesh(axis,new T.TorusGeometry(Math.sqrt(.74**2-(j*.32)**2),.013,6,48),cream,0,j*.32,0).rotation.x=1.571;
    for(let i=0;i<4;i++)mesh(axis,new T.TorusGeometry(.74,.012,6,48),cream,0,0,0).rotation.y=i*.785;
    const tv=group(scene,3,.04,.89,'TV');
    tv.rotation.y=-.24;
    box(tv,orange,0,.87,0,1.94,1.55,1.53,.2);
    box(tv,ink,-.16,.89,.71,1.4,1.24,.25,.12);
    [cream,0xffdf47,mint,0x70c7df,0xec91b2,orange,blue].forEach((c,i)=>box(tv,c,-.16+(i-3)*.172,.93,.84,.174,.84,.03));
    for(const y of [.89,1.27])cylinder(tv,cream,.72,y,.785,.13,.084).rotation.x=1.57;
    for(const x of [-1,1])tube(tv,ink,.019,[0,1.61,0],[x*.51,2.29,0]);
    const headphones=group(scene,-.63,.08,1.72,'Headphones');
    headphones.rotation.y=.39;
    mesh(headphones,new T.TorusGeometry(.64,.09,14,40,Math.PI),ink,0,.41,0);
    for(const s of [-1,1]){
      ball(headphones,ink,.57*s,.36,0,.4).scale.set(.54,1,1);
      ball(headphones,blue,.77*s,.36,0,.33).scale.set(.58,1,1);
    }
    // Fill the gaps between the earcups and around the narrow lamp arm for picking.
    for(const hitArea of [
      box(headphones,ink,0,.55,0,1.86,1.15,.72),
      box(lamp,ink,.22,1.19,.24,1.46,2.08,1.05),
    ]) hitArea.visible=false;
    // A striped rug, books and a leafy plant.
    box(scene,0x427a65,-.64,.049,1.53,4.01,.035,1.89);
    for(const x of [-2.39,-2.23,.95,1.11])box(scene,cream,x,.07,1.53,.071,.01,1.88);
    [orange,cream,blue].forEach((c,i)=>box(scene,c,-2.01,.179+i*.22,1.62,1.18,.202,1.44).rotation.y=i*.18);
    cylinder(scene,0xe06844,-3.45,.54,1.92,.44,1,.59);
    cylinder(scene,0x493427,-3.45,1.05,1.92,.5,.04);
    for(let i=0;i<10;i++){
      const stem=group(scene,-3.45,1,1.92);
      stem.rotation.y=i*2.4;
      stem.rotateZ(.21+.084*i);
      ball(stem,i%2?0x488d58:0x206345,0,.76,0,.29).scale.set(1,2.5,.53);
    }
  }
  const pointer=new T.Vector2();
  const ray=new T.Raycaster();
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const aim=new T.Vector3(0,mini ? .92 : 2.32,0);
  let active:Item|null=null, night=false, frame=0, visible=false;
  const target=new T.Vector3();
  let zoom=1,idleFrame=0;
  let mood:Mood='idle', nap=0, rest=0;
  function setMood(value:Mood){
    if(mood===value)return;
    mood=value;

    wake();
  }
  function react(busy:boolean){
    clearTimeout(nap);
    clearTimeout(rest);
    if(busy)setMood('busy');
    else {
      rest=window.setTimeout(()=>setMood('idle'),800);
      if(!motion.matches)nap=window.setTimeout(()=>setMood('sleep'),8500);
    }
  }
  react(false);
  function draw(){
    frame=0;clearTimeout(idleFrame);
    if(!visible)return;
    const angle=(mini ? .37 : .48)+pointer.x*(mini ? -.22 : .12);
    const elevation=(mini ? .16 : .43)+pointer.y*.095;
    const goal=aim.clone().add(new T.Vector3(Math.sin(angle),Math.tan(elevation),Math.cos(angle)).multiplyScalar(17));
    const k=motion.matches?1:.16;
    const sleepy=mood==='sleep';
    const working=mood==='busy'&&!motion.matches;
    const beat=motion.matches?0:performance.now()*.009;
    const drift=Math.sin(beat*.14);
    const lid=blinking ? .11 : working ? 1.16 : .85;
    eyes.visible=!sleepy;
    closed.visible=yawn.visible=sleepy;
    smile.visible=!sleepy;
    eyes.scale.y+=(lid-eyes.scale.y)*.42;
    eyes.scale.x+=((working?1.18:.94)-eyes.scale.x)*k;
    head.rotation.z+=((sleepy ? .17 : working?Math.sin(beat)*.064:-.07)-head.rotation.z)*k;
    eyes.position.x+=(pointer.x*.14+(working?Math.sin(beat)*.105:drift*.111)-eyes.position.x)*k;
    eyes.position.y+=(.102+pointer.y*.086+(working?0:.048)-eyes.position.y)*k;
    head.rotation.y+=((mini?0:.14)+pointer.x*.19-head.rotation.y)*k;
    const nod=sleepy ? .21+.047*drift : working?-.19+Math.sin(beat*1.5)*.104:-.095;
    head.rotation.x+=(nod-pointer.y*.13-head.rotation.x)*k;
    camera.position.lerp(goal,k);
    camera.zoom+=(zoom-camera.zoom)*k;
    camera.lookAt(target.lerp(aim,k));
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    if(working||Math.abs(head.rotation.x-nod+pointer.y*.13)>.001||Math.abs(eyes.scale.y-lid)>.01||camera.position.distanceTo(goal)>.002||Math.abs(zoom-camera.zoom)>.001||target.distanceTo(aim)>.001)wake();
    else if(mini&&!motion.matches)idleFrame=window.setTimeout(wake,65);
  }
  function wake(){if(!frame)frame=requestAnimationFrame(draw)}
  const resize=new ResizeObserver(()=>{
    const {clientWidth:w,clientHeight:h}=canvas;
    if(!h||!w)return;
    renderer.setSize(w,h,false);
    const span=mini?Math.max(2.95,2.8*w/h):Math.max(11.85,10.45*w/h);
    Object.assign(camera,{left:-span/2,right:span/2,top:span*h/w/2,bottom:-span*h/w/2});
    wake();
  });
  resize.observe(canvas);
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});
  view.observe(canvas);
  renderer.shadowMap.needsUpdate=true;
  camera.position.set(8,10,15);
  target.copy(aim);
  function select(next:Item|null){
    if(active===next)return;
    if(active) targets.get(active)!.scale.setScalar(1);
    if(next&&!motion.matches) targets.get(next)!.scale.setScalar(1.055);
    if(!mini)react(next==='Computer');
    active=next;
    if(!mini)canvas.style.cursor=next?'pointer':'default';
    hover(next);
    wake();
  }
  function hit(e:PointerEvent|MouseEvent){
    const rect=canvas.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width*2-1, y=1-(e.clientY-rect.top)/rect.height*2;
    if(!motion.matches)pointer.set(x,y);
    wake();
    if(mini){react(true);return;}
    ray.setFromCamera(new T.Vector2(x,y),camera);
    let obj:T.Object3D|null=ray.intersectObjects(scene.children,true)[0]?.object;
    while(obj&&!obj.userData.item)obj=obj.parent;
    select(obj?.userData.item??null);
  }
  canvas.onpointermove=hit;
  canvas.onpointerleave=()=>{pointer.set(0,0);select(null);wake()};
  canvas.onclick=e=>{hit(e);if(active)choose(active)};
  let blinking=false;
  const blink=setInterval(()=>{
    if(!visible||motion.matches)return;
    blinking=true;wake();
    openEyes=window.setTimeout(()=>{blinking=false;wake()},130);
  },4000);
  let openEyes=0;
  return {
    react,highlight:select,
    cycleMood(){
      clearTimeout(nap);
      clearTimeout(rest);
      setMood(mood==='busy'?'sleep':mood==='sleep'?'idle':'busy');
      rest=window.setTimeout(()=>react(false),2300);
    },
    focus(item:Item|null){
      if(item){
        new T.Box3().setFromObject(targets.get(item)!).getCenter(aim);
        zoom=2.2;
      }else{aim.set(0,2.32,0);zoom=1}
      wake();
    },
    lamp(){
      night=!night;
      sky.color.set(night?0xeeeeea:0xfffdf9);
      sky.intensity=night ? .68 : 1.84;
      sun.intensity=night ? .16 : 1.72;
      warm.intensity=night?8:0;
      materials.get(0xa4bcc5)?.emissive.set(night?0x101213:0x9fb6be);
      wake();
    },
    dispose(){
      clearTimeout(idleFrame);clearTimeout(nap);clearTimeout(rest);disposed=true;
      extras.forEach(m=>m.dispose());maps.forEach(m=>m.dispose());
      clearInterval(blink);clearTimeout(openEyes);cancelAnimationFrame(frame);
      canvas.onpointermove=canvas.onpointerleave=canvas.onclick=null;
      resize.disconnect();view.disconnect();
      scene.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()});
      materials.forEach(m=>m.dispose());
      sun.shadow.dispose();renderer.dispose();
    }
  };
}
