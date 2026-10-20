import { useEffect, useRef } from 'react';
import * as T from 'three';
import { art } from './art';

/** One vertical ribbon of actual deformable planes, with cyclic neighbours at the ends. */
export function Cards({ progress, onOpen }: {
  progress: React.RefObject<number>;
  onOpen: (index: number) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const open = useRef(onOpen);
  open.current = onOpen;

  useEffect(() => {
    const el = host.current!;
    const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(-720, 720, 450, -450, .1, 3000);
    camera.position.z = 1000;
    const textures = Array.from({ length: 5 }, (_, i) => {
      const texture = new T.CanvasTexture(art(i, 1200));
      texture.colorSpace = T.SRGBColorSpace;
      return texture;
    });
    const cards = Array.from({ length: 15 }, (_, i) => {
      const mesh = new T.Mesh(
        new T.PlaneGeometry(1, .8, 48, 24),
        new T.MeshBasicMaterial({ map: textures[i % 5], side: T.DoubleSide, transparent: true })
      );
      mesh.userData.index = i % 5;
      mesh.userData.slot = i - 5;
      scene.add(mesh);
      return mesh;
    });
    let width = 1440, height = 900, frame = 0, last = performance.now();
    let hovered = -1, lift = 0;
    const pointer = new T.Vector2(0, 0);
    const raycaster = new T.Raycaster();
    const hitAt = (event: PointerEvent | MouseEvent) => {
      const box = el.getBoundingClientRect();
      pointer.set((event.clientX - box.left) / box.width * 2 - 1, -(event.clientY - box.top) / box.height * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(cards).find(hit => hit.object.visible);
    };
    const move = (event: PointerEvent) => {
      const hit = hitAt(event);
      hovered = hit ? hit.object.userData.slot : -99;
      el.style.cursor = hit ? 'pointer' : 'default';
    };
    const click = (event: MouseEvent) => {
      const hit = hitAt(event);
      if (hit) open.current(hit.object.userData.index);
    };
    const leave = () => { hovered = -99; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('click', click);
    const resize = () => {
      width = el.clientWidth; height = el.clientHeight;
      camera.left = -width / 2; camera.right = width / 2;
      camera.top = height / 2; camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el); resize();
    const render = (now: number) => {
      const dt = Math.min(.04, (now - last) / 1000); last = now;
      const value = progress.current;
      const mobile = width <= 760;
      const cardWidth = mobile ? width * .66 : width * .264;
      const gap = mobile ? height * .34 : height * .47;
      const shift = mobile ? width * .2 : width * .147;
      const centralHover = Math.abs(hovered - value) < .5;
      lift += ((centralHover ? 1 : 0) - lift) * (1 - Math.exp(-12 * dt));
      cards.forEach(mesh => {
        const d = mesh.userData.slot - value;
        const distance = Math.abs(d);
        const sign = Math.sign(d);
        // Close neighbours travel linearly; distant cards gather into a receding stack.
        const offset = sign * (distance <= 1 ? distance : 1 + (distance - 1) * .14);
        const depth = Math.max(0, distance - 1);
        const scale = 1 - Math.min(.2, depth * .04);
        const isCenter = distance < .5;
        mesh.visible = distance < 5.8;
        mesh.position.set(-offset * shift, -offset * gap + (mobile ? height * .03 : 0) + (isCenter ? lift * 9 : 0), -distance * 12);
        mesh.scale.setScalar(cardWidth * scale);
        mesh.rotation.set(isCenter ? pointer.y * lift * .025 : 0, -.015 + Math.min(1, distance) * .14 + (isCenter ? pointer.x * lift * .025 : 0), -.015 - offset * .035);
        mesh.material.opacity = Math.max(0, 1 - Math.max(0, distance - 3) * .25);
        const positions = mesh.geometry.attributes.position;
        const bend = Math.min(1, distance) * .065;
        for (let j = 0; j < positions.count; j++) {
          const column = j % 49, row = Math.floor(j / 49);
          const x = column / 48 - .5, y = .4 - row / 24 * .8;
          // Shift the middle of each vertical edge right; the trajectory itself stays straight.
          positions.setXYZ(j, x + (1 - (y / .4) ** 2) * bend, y, x * x * bend * 1.6);
        }
        positions.needsUpdate = true;
      });
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('click', click);
      cards.forEach(mesh => { mesh.geometry.dispose(); mesh.material.dispose(); });
      textures.forEach(texture => texture.dispose()); renderer.dispose(); el.replaceChildren();
    };
  }, [progress]);
  return <div className="cards-canvas" ref={host} aria-hidden="true" />;
}
