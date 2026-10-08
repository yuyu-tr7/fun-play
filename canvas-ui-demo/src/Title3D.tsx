import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { parse } from 'opentype.js';

export function Title3D() {
 const host = useRef<HTMLDivElement>(null);
 const [ready,setReady] = useState(false);
 useEffect(()=>{
  const el=host.current!; let disposed=false;
  let renderer:THREE.WebGLRenderer;
  try {renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});} catch {return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
  renderer.setClearColor(0xffffff,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  el.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.OrthographicCamera(-8,8,4,-4,.1,100);
  camera.position.set(0,0,23);
  const group=new THREE.Group();scene.add(group);
  scene.add(new THREE.HemisphereLight(0xffffff,0xcccccc,2));
  const key=new THREE.DirectionalLight(0xffffff,2.8);key.position.set(-4,6,10);scene.add(key);
  const rim=new THREE.DirectionalLight(0xffffff,1.6);rim.position.set(5,1,-3);scene.add(rim);
  const front=new THREE.MeshBasicMaterial({color:0x252d27,side:THREE.DoubleSide});
  const side=new THREE.MeshStandardMaterial({color:0x59605b,metalness:.2,roughness:.48});
  const geometries:THREE.BufferGeometry[]=[];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true;
  const pointer=new THREE.Vector2(9,9);
  const particles:{mesh:THREE.Mesh;offset:THREE.Vector3;velocity:THREE.Vector3;center:THREE.Vector3;contact:boolean;twist:number;spin:number}[]=[];
  const world=new THREE.Vector3(), projected=new THREE.Vector3();
  const inverse=new THREE.Quaternion();
  let lastTime=0;
  const fieldSize=64;
  const fieldData=new Float32Array(fieldSize*fieldSize*4);
  const field=new THREE.DataTexture(fieldData,fieldSize,fieldSize,THREE.RGBAFormat,THREE.FloatType);
  field.magFilter=THREE.NearestFilter;field.minFilter=THREE.NearestFilter;field.needsUpdate=true;
  const target=new THREE.WebGLRenderTarget(1,1,{samples:4});
  const postScene=new THREE.Scene();
  const postCamera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  const postMaterial=new THREE.ShaderMaterial({
   uniforms:{content:{value:target.texture},field:{value:field}},
   vertexShader:'varying vec2 uvCoord; void main(){uvCoord=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`varying vec2 uvCoord; uniform sampler2D content; uniform sampler2D field;
   void main(){vec2 push=texture2D(field,uvCoord).rg*.024;
    vec4 r=texture2D(content,clamp(uvCoord-push*1.07,.001,.999));
    vec4 g=texture2D(content,clamp(uvCoord-push,.001,.999));
    vec4 b=texture2D(content,clamp(uvCoord-push*.93,.001,.999));
    gl_FragColor=vec4(r.r*r.a+1.-r.a,g.g*g.a+1.-g.a,b.b*b.a+1.-b.a,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
  });
  const quad=new THREE.PlaneGeometry(2,2);postScene.add(new THREE.Mesh(quad,postMaterial));
  const move=(event:PointerEvent)=>{
   if(motion.matches || (event.pointerType!=='mouse' && event.pointerType!=='pen'))return;
   const rect=el.getBoundingClientRect();
   const x=(event.clientX-rect.left)/rect.width,y=1-(event.clientY-rect.top)/rect.height;
   if(pointer.x<2){
    const dx=THREE.MathUtils.clamp((x-pointer.x)*25,-.8,.8),dy=THREE.MathUtils.clamp((y-pointer.y)*25,-.8,.8);
    for(let j=0;j<fieldSize;j++)for(let i=0;i<fieldSize;i++){
     const distance=Math.hypot((i/fieldSize-x)*rect.width/rect.height,j/fieldSize-y);
     if(distance>.19)continue;
     const weight=Math.pow(1-distance/.19,2),k=(j*fieldSize+i)*4;
     fieldData[k]=THREE.MathUtils.clamp(fieldData[k]+dx*weight,-1.5,1.5);
     fieldData[k+1]=THREE.MathUtils.clamp(fieldData[k+1]+dy*weight,-1.5,1.5);
    }
   }
   pointer.set(x,y);
  };
  const leave=()=>pointer.set(9,9);
  el.addEventListener('pointermove',move,{passive:true});
  el.addEventListener('pointerleave',leave);
  el.addEventListener('pointercancel',leave);
  let titleWidth=12, titleHeight=6.3;
  scene.fog=new THREE.Fog(0xffffff,21,30);
  const draw=(time:number)=>{
   if(!visible)return;
   const t=motion.matches?0:time*.00019;
   group.rotation.set(.40+Math.sin(t*.7)*.055, t, -.10);
   group.position.y=motion.matches?0:Math.sin(t*1.3)*.13;
   const dt=lastTime?Math.min((time-lastTime)/1000,.035):1/60;lastTime=time;
   const decay=motion.matches?0:Math.exp(-5.5*dt);
   for(let i=0;i<fieldData.length;i+=4){fieldData[i]*=decay;fieldData[i+1]*=decay;}
   field.needsUpdate=true;
   renderer.setRenderTarget(target);renderer.render(scene,camera);
   renderer.setRenderTarget(null);renderer.render(postScene,postCamera);
  };
  const resize=()=>{
   const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
   renderer.setSize(w,h);target.setSize(Math.round(w*renderer.getPixelRatio()),Math.round(h*renderer.getPixelRatio()));
   const aspect=w/h;
   const halfHeight=Math.max(titleHeight/.78,titleWidth/(aspect*.88))/2;
   camera.left=-halfHeight*aspect;camera.right=halfHeight*aspect;
   camera.top=halfHeight;camera.bottom=-halfHeight;
   camera.updateProjectionMatrix();draw(0);
  };
  const observer=new ResizeObserver(resize);observer.observe(el);
  const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;renderer.setAnimationLoop(visible?draw:null)});intersection.observe(el);
  fetch('/fonts/NeueMontreal-Regular.otf').then(r=>{if(!r.ok)throw Error('font');return r.arrayBuffer()}).then(buffer=>{
   if(disposed)return;
   const font=parse(buffer);
   const text='See things differently.  See things differently.  ';
   const glyphs=font.stringToGlyphs(text);
   const radius=5;
   const total=glyphs.reduce((sum,g)=>sum+(g.advanceWidth || 0),0);
   const unit=2*Math.PI*radius/total;
   let cursor=0;
   for(const glyph of glyphs){
    const advance=(glyph.advanceWidth || 0)*unit;
    const angle=(cursor+advance/2)/radius;
    cursor+=advance;
    const path=glyph.getPath(-advance/2,-.42,font.unitsPerEm*unit);
    const shapes=new THREE.ShapePath();
    for(const c of path.commands){
     if(c.type==='M')shapes.moveTo(c.x,-c.y);
     else if(c.type==='L')shapes.lineTo(c.x,-c.y);
     else if(c.type==='C')shapes.bezierCurveTo(c.x1,-c.y1,c.x2,-c.y2,c.x,-c.y);
     else if(c.type==='Q')shapes.quadraticCurveTo(c.x1,-c.y1,c.x,-c.y);
     else if(c.type==='Z')shapes.currentPath?.closePath();
    }
    const geometry=new THREE.ShapeGeometry(shapes.toShapes(false),16);
    geometries.push(geometry);
    // Wrap every vertex onto a cylinder so each glyph follows the ring's curve.
    const positions=geometry.attributes.position;
    for(let i=0;i<positions.count;i++){
     const theta=angle+positions.getX(i)/radius;
     positions.setXYZ(i,Math.sin(theta)*radius,positions.getY(i),Math.cos(theta)*radius);
    }
    geometry.computeVertexNormals();
    if(!positions.count)continue;
    geometry.computeBoundingBox();
    const center=geometry.boundingBox!.getCenter(new THREE.Vector3());
    geometry.translate(-center.x,-center.y,-center.z);
    const mesh=new THREE.Mesh(geometry,front);mesh.position.copy(center);group.add(mesh);
    particles.push({mesh,offset:new THREE.Vector3(),velocity:new THREE.Vector3(),center,contact:false,twist:0,spin:0});
   }
   resize();setReady(true);renderer.setAnimationLoop(draw);
  }).catch(()=>{});
  resize();
  return()=>{disposed=true;el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);el.removeEventListener('pointercancel',leave);observer.disconnect();intersection.disconnect();renderer.setAnimationLoop(null);field.dispose();target.dispose();postMaterial.dispose();quad.dispose();geometries.forEach(g=>g.dispose());front.dispose();side.dispose();renderer.dispose();renderer.domElement.remove()};
 },[]);
 return <div className="sculpted-title" ref={host}><h1 className={ready?'title-accessible':'title-fallback'}>See things a<br/>little differently.</h1></div>;
}
