import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function BrandRing({onHome}: {onHome: React.MouseEventHandler<HTMLAnchorElement>}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const dragged = useRef(false);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext('webgl2', {alpha:true, antialias:true});
    if (!context) return;
    const renderer = new THREE.WebGLRenderer({canvas,context,alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1.04,1.04,.61,-.61,.1,20);
    camera.position.z = 6;

    // One wordmark per third of the circumference, with a quieter reverse side.
    const label = document.createElement('canvas');
    label.width = 1024;
    label.height = 256;
    const ctx = label.getContext('2d')!;
    const texture = new THREE.CanvasTexture(label);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.repeat.x = 3;
    texture.offset.x = .35;
    texture.anisotropy = Math.min(8,renderer.capabilities.getMaxAnisotropy());
    const geometry = new THREE.CylinderGeometry(1,1,Math.PI/6,128,1,true);
    const front = new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false});
    const back = new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.BackSide,opacity:.32,depthWrite:false});
    const ring = new THREE.Group();
    const face = new THREE.Mesh(geometry,front);
    face.renderOrder = 1;
    ring.add(face,new THREE.Mesh(geometry,back));
    ring.rotation.x = .33;
    scene.add(ring);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let drag: {x:number; angle:number} | null = null;
    let visible = false;
    let last = 0;
    const render = () => renderer.render(scene,camera);
    const drawLabel = () => {
      ctx.clearRect(0,0,1024,256);
      ctx.font = '500 192px "Neue Montreal", Arial, sans-serif';
      ctx.fillStyle = '#111';
      ctx.fillText('Fun & Play',38,188,870);
      ctx.fillStyle = '#ef662e';
      ctx.beginPath();
      ctx.arc(944,168,22,0,Math.PI*2);
      ctx.fill();
      texture.needsUpdate = true;
      render();
      canvas.dataset.ready = 'true';
    };
    drawLabel();
    document.fonts.addEventListener('loadingdone',drawLabel);
    const tick = (now:number) => {
      if (!drag) ring.rotation.y -= Math.min(50,now-last)*.00032;
      last = now;
      render();
    };
    const update = () => {
      renderer.setAnimationLoop(visible && !motion.matches ? tick : null);
      render();
    };
    const observer = new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; update(); });
    observer.observe(canvas);
    const size = new ResizeObserver(() => {
      renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
      render();
    });
    size.observe(canvas);
    motion.addEventListener('change',update);
    canvas.onpointerdown = e => {
      if (e.button !== 0) return;
      dragged.current = false;
      canvas.setPointerCapture(e.pointerId);
      drag={x:e.clientX,angle:ring.rotation.y};
    };
    canvas.onpointermove = e => {
      if (!drag) return;
      const dx = e.clientX-drag.x;
      if (Math.abs(dx)>4) dragged.current = true;
      ring.rotation.y = drag.angle + dx * 2 / canvas.clientWidth;
      render();
    };
    canvas.onlostpointercapture = () => {drag=null};
    return () => {
      canvas.onpointerdown=canvas.onpointermove=canvas.onlostpointercapture=null;
      document.fonts.removeEventListener('loadingdone',drawLabel);
      motion.removeEventListener('change',update);
      observer.disconnect();
      size.disconnect();
      renderer.setAnimationLoop(null);
      texture.dispose();
      geometry.dispose();
      front.dispose();
      back.dispose();
      renderer.dispose();
    };
  },[]);
  return <a className="studio-brand" href="/" aria-label="Fun & Play" draggable={false}
    onClick={e => {
      if (dragged.current && e.detail) e.preventDefault();
      else onHome(e);
    }}>
    <canvas className="brand-ring" ref={ref} aria-hidden="true" />
    <span>Fun &amp; Play.</span>
  </a>;
}
