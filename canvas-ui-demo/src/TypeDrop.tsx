import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import './type-drop.css';

const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = Matter;

const primaryLetters = [
  ['F', 'square', 'blue'], ['U', 'bare', 'ink'], ['N', 'round', 'orange'],
  ['&', 'bare', 'blue'], ['P', 'round', 'yellow'], ['L', 'square', 'ink'],
  ['A', 'bare', 'orange'], ['Y', 'square', 'pink'], ['.', 'bare', 'ink'],
] as const;

const letters = [
  ...primaryLetters,
  ...Array.from('DIGITALPLAYGROUND', (letter, index) => {
    const [, shape, color] = primaryLetters[(index * 5 + 2) % primaryLetters.length];
    return [letter, shape, color] as const;
  }),
];

// Only a few letters get a second printed shape, so their silhouettes stand out.
const accents: Partial<Record<number, 'split' | 'tab' | 'orbit'>> = {
  0: 'split', 4: 'orbit', 7: 'tab', 12: 'tab', 16: 'split', 20: 'orbit', 23: 'tab',
};

export function TypeDrop() {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = field.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const elements = Array.from(stage.querySelectorAll<HTMLButtonElement>('button'));
    const engine = Engine.create({enableSleeping: true, positionIterations: 8});
    engine.gravity.y = 1.45;
    let bodies: Matter.Body[] = [];
    let offsetsY: number[] = [];
    let releases: {index: number; at: number}[] = [];
    let nextRelease = 0, dropTime = 0;
    let joint: Matter.Constraint | undefined;
    const lastLift = new Map<Matter.Body, number>();
    let mouseSample: {x: number; y: number; time: number} | undefined;
    let hovered: Matter.Body | undefined;
    let pointer: number | undefined;
    let width = 0, height = 0, size = 0;
    let visible = false, started = false;
    let frame = 0, last = 0, elapsed = 0;
    const step = 1000 / 60;

    function draw() {
      bodies.forEach((body, i) => {
        elements[i].style.transform = `translate3d(${body.position.x - size / 2}px,${body.position.y - offsetsY[i]}px,0) rotate(${body.angle}rad)`;
      });
    }
    function tick(now: number) {
      frame = 0;
      elapsed += Math.min(now - last, 50);
      last = now;
      while (elapsed >= step) {
        dropTime += step;
        while (nextRelease < releases.length && releases[nextRelease].at <= dropTime) {
          const {index} = releases[nextRelease++];
          elements[index].disabled = false;
          elements[index].removeAttribute('data-poised');
          Composite.add(engine.world, bodies[index]);
        }
        Engine.update(engine, step);
        elapsed -= step;
      }
      draw();
      if (nextRelease < releases.length || joint || bodies.some(body => !body.isSleeping)) frame = requestAnimationFrame(tick);
    }
    function wake() {
      if (frame || !started || !visible || motion.matches) return;
      last = performance.now();
      elapsed = 0;
      frame = requestAnimationFrame(tick);
    }
    function release() {
      if (joint) Composite.remove(engine.world, joint);
      joint = undefined;
      pointer = undefined;
      elements.forEach(el => el.classList.remove('is-held'));
    }
    function layout(drop: boolean) {
      release();
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      width = stage.clientWidth;
      height = stage.clientHeight;
      size = elements[0].offsetWidth;
      lastLift.clear();
      hovered = undefined;
      mouseSample = undefined;
      offsetsY = elements.map(element => element.offsetHeight / 2);
      dropTime = 0;
      nextRelease = 0;
      releases = [];
      if (drop) {
        const order = elements.map((_, index) => index);
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        // Short pairs and trios separated by longer gaps, in different lanes each time.
        const gaps = [220, 90, 370, 150, 80, 320];
        let at = 0;
        releases = order.map((index, beat) => {
          const release = {index, at};
          at += gaps[beat % gaps.length] * (.85 + Math.random() * .3);
          return release;
        });
      }
      elements.forEach(element => {
        element.disabled = !started || drop;
        element.removeAttribute('data-poised');
      });
      const cols = Math.max(1, Math.floor(width / (size * 1.06)));
      const rows = Math.ceil(letters.length / cols);
      bodies = letters.map(([letter, shape], i) => {
        const column = i % cols;
        const row = Math.floor(i / cols);
        const lane = ((row % 2 ? cols - 1 - column : column) + .5) / cols;
        const x = width * (drop ? .05 + lane * .9 : lane);
        const y = drop ? -size * (.75 + Math.random() * .35)
          : height - size / 2 - row * Math.min(size * 1.06, (height - size) / Math.max(1, rows - 1));
        const options = {restitution: .25, friction: .64, frictionAir: .009, angle: drop ? (Math.random() - .5) * .8 : 0};
        const accent = accents[i];
        const round = accent ? accent === 'orbit' : shape === 'round';
        const bare = !accent && shape === 'bare';
        const bodyHeight = offsetsY[i] * 2;
        const body = round || letter === '.'
          ? Bodies.circle(x, y, size * (letter === '.' ? .075 : .5), options)
          : Bodies.rectangle(x, y, size * (bare ? .65 : 1), bodyHeight * (bare ? .7 : 1),
            accent === 'tab' ? {...options, chamfer: {radius: bodyHeight / 2}} : options);
        if (drop) {
          Body.setVelocity(body, {x: (lane - .5) * 2 + Math.random() * 2 - 1, y: 0});
          Body.setAngularVelocity(body, (Math.random() - .5) * .065);
        }
        return body;
      });
      const wall = {isStatic: true, friction: .8};
      Composite.add(engine.world, [...(drop ? [] : bodies), Bodies.rectangle(width/2,height+50,width+200,100,wall),
        Bodies.rectangle(-50,0,100,height*2+size*20,wall), Bodies.rectangle(width+50,0,100,height*2+size*20,wall)]);
      draw();
      if (drop) wake();
    }
    function point(event: PointerEvent) {
      const rect = stage.getBoundingClientRect();
      return {x: Math.max(size/2, Math.min(width-size/2,event.clientX-rect.left)),
        y: Math.max(size/2, Math.min(height-size/2,event.clientY-rect.top))};
    }
    function grab(event: PointerEvent) {
      const index = elements.indexOf(event.target as HTMLButtonElement);
      if (pointer !== undefined || index < 0 || event.button !== 0) return;
      const body = bodies[index];
      const anchor = point(event);
      joint = Constraint.create({pointA: anchor, bodyB: body, pointB: Matter.Vector.sub(anchor, body.position),
        length: 0, stiffness: .24, damping: .16});
      Composite.add(engine.world, joint);
      pointer = event.pointerId;
      elements[index].setPointerCapture(pointer);
      elements[index].classList.add('is-held');
      Sleeping.set(body, false);
      wake();
    }
    function move(event: PointerEvent) {
      if (!joint) {
        if (event.pointerType !== 'mouse' || event.buttons || motion.matches || !visible) return;
        const rect = stage.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const previous = mouseSample;
        mouseSample = {x, y, time: event.timeStamp};
        if (previous && x === previous.x && y === previous.y) return;
        const hits = Matter.Query.point(bodies, {x, y});
        const body = hits[hits.length - 1];
        if (body && body !== hovered && event.timeStamp - (lastLift.get(body) ?? -Infinity) > 450) {
          const dt = previous ? Math.max(8, event.timeStamp - previous.time) : 16;
          const sweep = previous ? Math.min(2, Math.max(-2, (x - previous.x) / dt)) : 0;
          const offset = Math.min(1, Math.max(-1, (x - body.position.x) / (size / 2)));
          Sleeping.set(body, false);
          Body.setVelocity(body, {
            x: body.velocity.x * .4 + sweep * 2,
            y: -Math.sqrt(size) * (.84 + Math.abs(sweep) * .18),
          });
          Body.setAngularVelocity(body, sweep * .03 - offset * .075);
          lastLift.set(body, event.timeStamp);
          wake();
        }
        hovered = body;
        return;
      }
      if (pointer !== event.pointerId) return;
      joint.pointA = point(event);
      if (motion.matches && joint.bodyB) { Body.setPosition(joint.bodyB, Matter.Vector.sub(joint.pointA,joint.pointB)); draw(); }
    }
    function end(event: PointerEvent) { if (pointer === event.pointerId) release(); }
    function nudge(event: MouseEvent) {
      const index = elements.indexOf(event.target as HTMLButtonElement);
      if (index < 0 || event.detail !== 0) return;
      const body = bodies[index];
      const direction = body.position.x > width / 2 ? -1 : 1;
      if (motion.matches) { Body.translate(body,{x: direction * 12,y: 0}); draw(); return; }
      Sleeping.set(body,false);
      Body.setVelocity(body,{x: direction * 3,y: -10});
      Body.setAngularVelocity(body,direction * .08);
      wake();
    }
    function startAtBottom() {
      const page = document.scrollingElement;
      if (started || !page) return;
      const remaining = Math.max(0, page.scrollHeight - page.scrollTop - page.clientHeight);
      const entered = page.clientHeight - stage.getBoundingClientRect().top;
      const approach = Math.min(1, Math.max(0, entered / Math.max(1, entered + remaining)));
      if (!motion.matches && approach > 0) {
        // Preview the same bodies that will enter the simulation, so release
        // preserves the exact position and tilt from the final scroll frame.
        const lanes = [.39, .64, .24];
        releases.slice(0, lanes.length).forEach(({index}, i) => {
          const body = bodies[index];
          const progress = Math.max(0, (approach - i * .09) / (1 - i * .09));
          const eased = progress * progress * (3 - 2 * progress);
          Body.setPosition(body, {
            x: width * lanes[i],
            y: size * (-.48 + eased * (1.48 - i * .24)),
          });
          elements[index].toggleAttribute('data-poised', progress > 0);
        });
        draw();
      } else if (!motion.matches) {
        releases.slice(0, 3).forEach(({index}) => elements[index].removeAttribute('data-poised'));
      }
      if (remaining > 2) return;
      started = true;
      if (motion.matches) layout(false);
      else wake();
    }
    const resize = new ResizeObserver(() => {
      if (width !== stage.clientWidth || height !== stage.clientHeight) {
        layout(!motion.matches);
        startAtBottom();
      }
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) { cancelAnimationFrame(frame); frame = 0; }
      else { startAtBottom(); wake(); }
    }, {threshold: .22});
    const updateMotion = () => { cancelAnimationFrame(frame); frame = 0; layout(!motion.matches); startAtBottom(); };
    const leave = () => { mouseSample = undefined; hovered = undefined; };
    stage.addEventListener('pointerleave',leave);
    stage.addEventListener('pointerdown',grab);
    stage.addEventListener('pointermove',move);
    stage.addEventListener('pointerup',end);
    stage.addEventListener('lostpointercapture',end);
    stage.addEventListener('pointercancel',end);
    stage.addEventListener('click',nudge);
    motion.addEventListener('change',updateMotion);
    layout(!motion.matches);
    resize.observe(stage);
    visibility.observe(stage);
    window.addEventListener('scroll',startAtBottom,{passive:true});
    window.addEventListener('resize',startAtBottom);
    if (location.hash === '#type-drop') window.scrollTo(0, document.documentElement.scrollHeight);
    startAtBottom();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener('scroll',startAtBottom);
      window.removeEventListener('resize',startAtBottom);
      motion.removeEventListener('change',updateMotion);
      stage.removeEventListener('pointerleave',leave);
      stage.removeEventListener('pointerdown',grab);
      stage.removeEventListener('pointermove',move);
      stage.removeEventListener('pointerup',end);
      stage.removeEventListener('pointercancel',end);
      stage.removeEventListener('lostpointercapture',end);
      stage.removeEventListener('click',nudge);
      Composite.clear(engine.world,false);
      Engine.clear(engine);
    };
  }, []);

  return <section id="type-drop" className="type-drop" aria-label="Type drop">
    <div ref={field} className="type-drop-stage" aria-label="Interactive letter tiles">
      {letters.map(([letter, shape, color], index) => <button key={index} data-accent={accents[index]} data-period={letter === '.' || undefined} type="button"
        className={'type-tile type-tile-' + shape + ' type-tile-' + color}
        aria-label={letter === '.' ? 'Move the period' : 'Move ' + letter}>
        {letter}
      </button>)}
    </div>
  </section>;
}
