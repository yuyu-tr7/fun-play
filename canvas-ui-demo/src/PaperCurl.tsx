import type {CSSProperties} from 'react';

export type Fold = {
  leaf: number;
  direction: number;
  progress: number;
  slope: number;
  grab: number;
};

// Integrate the tangent along the sheet. Each band starts at the previous
// band's outer edge. Only mount the side facing the eye, even at the spine.
export function foldStyle({direction,progress,slope,leaf,grab}:Fold) {
  const fraction = direction === 1 ? progress : 1-progress;
  const lift = Math.sin(Math.PI*fraction);
  const angle = Math.PI*fraction + .17*Math.sin(2*Math.PI*fraction);
  const flex = leaf===0 ? .24 : 1;
  const count = leaf===0 ? 2 : 5;
  const distance = 7;
  let x=0, z=0;
  const bands = Array.from({length:count}, (_,i)=>{
    const t=i/count;
    const theta=angle + (.5-t-.5/count)*lift*flex*(.82+Math.abs(slope)*.6);
    const dx=Math.cos(theta), dz=Math.sin(theta);
    const back=dx*(distance-z)+dz*x<0;
    const start=back ? 1-t-1/count : t;
    const style:CSSProperties={
      transformOrigin:'0 '+(50+(grab-.5)*lift*35)+'%',
      transform:`perspective(${distance*50}cqw) translate3d(${x*100}%,0,${z*50}cqw) rotateY(${-theta}rad) translateX(${-100*t}%) skewY(${direction*slope*12*flex}deg) ${back?'rotateY(180deg) translateX(-100%)':''}`,
      clipPath:`inset(0 calc(${100*(1-start-1/count)}% - 1px) 0 calc(${100*start}% - 1px))`,
      zIndex:i+1,
    };
    x+=dx/count;
    z+=dz/count;
    return {back,style};
  });
  return {bands, style:{
    '--lift':lift,
    '--shade':lift*(.16+.24*Math.abs(Math.cos(angle))),
    '--cast':x,
  } as CSSProperties};
}
