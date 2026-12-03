import { useEffect, useRef } from 'react';
import { Rive, RuntimeLoader } from '@rive-app/canvas';
import wasmUrl from '@rive-app/canvas/rive.wasm?url';

RuntimeLoader.setWasmUrl(wasmUrl);

export default function OpusEditor() {
 const canvas = useRef<HTMLCanvasElement>(null);
 useEffect(() => {
  const surface = canvas.current!;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let loaded = false;
  const update = () => {
   if (!loaded) return;
   if (visible && !reducedMotion.matches) player.play();
   else player.pause();
  };
  const player = new Rive({
   canvas: surface,
   src: '/videos/opus-editor.riv',
   artboard: 'Artboard',
   stateMachines: 'State Machine 1',
   autoplay: false,
   onLoad: () => {
    loaded = true;
    player.resizeDrawingSurfaceToCanvas();
    update();
   },
  });
  const resize = new ResizeObserver(() => {
   if (loaded) player.resizeDrawingSurfaceToCanvas();
  });
  const visibility = new IntersectionObserver(([entry]) => {
   visible = entry.isIntersecting;
   update();
  });
  resize.observe(surface);
  visibility.observe(surface);
  reducedMotion.addEventListener('change', update);
  return () => {
   resize.disconnect();
   visibility.disconnect();
   reducedMotion.removeEventListener('change', update);
   player.cleanup();
  };
 }, []);
 return <canvas className="opus-editor-preview" ref={canvas} role="img" aria-label="OpusClip video editor with transcript, vertical preview and timeline"/>;
}
