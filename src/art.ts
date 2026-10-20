export function art(index:number, size=900):HTMLCanvasElement {
 const c=document.createElement('canvas'); c.width=size;c.height=size*.75;const x=c.getContext('2d')!;let w=c.width,h=c.height;
 x.fillStyle=['#dfff00','#f1b4bc','#a8b5ff','#121719','#e6e5df'][index%5];x.fillRect(0,0,w,h);
 if(index===0){x.translate(w/2,h/2);x.rotate(-.18);for(let i=0;i<34;i++){let a=i/34*Math.PI*2;x.save();x.translate(Math.cos(a)*w*.3,Math.sin(a)*h*.3);x.rotate(a+Math.PI/2);x.fillStyle='#1a2203';x.font=`900 ${w*.12}px Arial`;x.fillText('PLAY'[i%4],0,0);x.restore();}x.fillStyle='#263300';x.font=`${w*.022}px monospace`;x.fillText('TYPE IN MOTION',-w*.095,10);}
 if(index===1){x.fillStyle='#411322';x.font=`bold ${w*.018}px monospace`;for(let y=0;y<48;y++)for(let a=0;a<90;a++){let dx=(a-45)/35,dy=(y-25)/22;let v=Math.sin(dx*5+dy*3)*Math.cos(dy*5);if(dx*dx+dy*dy<.85+v*.18)x.fillText(' .:+*#@'[Math.min(6,Math.floor((v+1)*3.5))],a*w/90,y*h/48);} }
 if(index===2){x.fillStyle='#14236e';x.font=`bold ${w*.022}px monospace`;for(let y=0;y<37;y++)for(let a=0;a<65;a++){let body=((a-30)/17)**2+((y-24)/10)**2<1;let head=((a-40)/8)**2+((y-12)/8)**2<1;let beak=a>44&&a<55&&y>12&&y<17;if(body||head||beak)x.fillText(a===42&&y===10?'●':':+@#'[Math.abs(a*y)%4],a*w/65,y*h/37);}}
 if(index===3){for(let i=0;i<12000;i++){let a=i*2.39996,z=1-2*i/12000,r=Math.sqrt(1-z*z),xx=Math.cos(a)*r,yy=Math.sin(a)*r;let light=(xx+1)/2;x.fillStyle=`rgba(220,229,227,${.15+light*.8})`;x.beginPath();x.arc(w/2+xx*w*.29,h/2+z*h*.39,.5+light*1.2,0,7);x.fill();}}
 if(index===4){x.fillStyle='#20241e';x.font=`bold ${w*.18}px Arial`;x.fillText('framia',w*.18,h*.57);x.fillStyle='#fe5b26';x.beginPath();x.arc(w*.8,h*.42,w*.025,0,7);x.fill();x.font=`${w*.02}px monospace`;x.fillStyle='#444';x.fillText('A LITTLE SPACE FOR BIG IDEAS.',w*.25,h*.66);}
 return c;
}
export const artwork=Array.from({length:5},(_,i)=>art(i).toDataURL());
