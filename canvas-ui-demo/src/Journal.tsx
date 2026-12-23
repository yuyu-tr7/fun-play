import { foldStyle, type Fold } from './PaperCurl';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import './journal.css';

const collage = {
  soda:'Cream soda poster', review:'Coffee review', list:'Shopping list',
  fair:'Print fair poster', press:'Print studio', proofs:'Colour proofs',
  jazz:'After Hours', dusk:'Evening sky', live:'Concert ticket',
};
const objects = {
  berries:'Strawberries', coupe:'Coupé', orchid:'Orchid', tea:'Matcha',
  bag:'Shoulder bag', wallet:'Card case', keys:'Keys', buds:'Earbuds',
  digicam:'Digital camera', scent:'Perfume', diary:'Notebook', shades:'Sunglasses',
  balm:'Lip balm', clip:'Hair clip', metro:'Metro pass', foil:'Gold star',
};
const materials = {
  ...objects,
  ...collage,
  crane: 'Paper crane', camera: 'Camera', ticket: 'Cinema ticket', stamp: 'Postage stamp',
  tape: 'Gingham tape', stripe: 'Striped tape', balloons: 'Sunset print', room: 'Record print',
  color: 'Colour swatches', flower: 'Pressed flower', map: 'Folded map', cassette: 'Mix tape',
  cinema: 'Matinee stub', note: 'Postcard', star: 'Star sticker', heart: 'Heart sticker', film: 'Film strip',
};
type Material = keyof typeof materials;
type Piece = { id: string; kind: Material; page: number; x: number; y: number; angle: number; size?: number };
type Mode = 'Turn' | 'Stick' | 'Orbit';
const storageKey = 'fun-play.journal.v2';
const initial: Piece[] = [
  {id:'print', kind:'balloons', page:0, x:46, y:44, angle:-8},
  {id:'strip', kind:'tape', page:0, x:48, y:21, angle:6},
  {id:'pass', kind:'ticket', page:0, x:62, y:76, angle:9},
  {id:'bird', kind:'crane', page:1, x:55, y:54, angle:11},
  {id:'post', kind:'stamp', page:1, x:82, y:16, angle:8},
  {id:'library', kind:'room', page:2, x:48, y:46, angle:8},
  {id:'line', kind:'stripe', page:2, x:50, y:25, angle:-9},
  {id:'lens', kind:'camera', page:3, x:49, y:64, angle:-15},
];
const keepsakes:Piece[]=[
  {id:'stub',kind:'cinema',page:0,x:22,y:78,angle:-8},
  {id:'pink',kind:'heart',page:0,x:78,y:53,angle:14},
  {id:'letter',kind:'note',page:1,x:48,y:36,angle:-6},
  {id:'route',kind:'map',page:1,x:53,y:77,angle:5},
  {id:'star',kind:'star',page:1,x:21,y:55,angle:-14},
  {id:'tunes',kind:'cassette',page:2,x:64,y:78,angle:-7},
  {id:'daisy',kind:'flower',page:2,x:21,y:62,angle:8},
  {id:'negative',kind:'film',page:3,x:46,y:28,angle:-4},
  {id:'receipt',kind:'cinema',page:3,x:77,y:72,angle:7},
  {id:'gold',kind:'star',page:3,x:28,y:74,angle:17},
  {id:'fan',kind:'color',page:4,x:53,y:40,angle:-9},
  {id:'mail',kind:'stamp',page:4,x:26,y:73,angle:-8},
  {id:'bloom',kind:'flower',page:4,x:68,y:71,angle:13},
  {id:'love',kind:'heart',page:5,x:51,y:52,angle:-6},
  {id:'ribbon',kind:'stripe',page:5,x:58,y:83,angle:6},
  {id:'spark',kind:'star',page:5,x:80,y:22,angle:12},
];
const pages: [Material,number,number,number,number][][] = [
  [['heart',84,23,10,13],['flower',42,43,-12,13],['star',83,66,-11,15],['camera',75,85,6,23]],
  [['review',27,29,-3,34],['soda',29,69,-5,38],['list',74,54,3,38],['tape',74,33,7,23],['flower',68,82,-9,18]],
  [['press',68,33,7,40],['stripe',65,11,-6,27],['fair',27,72,-8,36],['stamp',81,79,7,17]],
  [['proofs',34,39,-6,48],['color',70,56,9,52],['star',22,75,15,15]],
  [['dusk',35,36,-6,45],['tape',33,11,3,24],['live',73,63,7,33],['ticket',29,81,-9,36]],
  [['cassette',71,59,9,50],['jazz',40,63,-8,46],['heart',77,83,10,16]],
  [['berries',72,19,4,28],['coupe',28,41,-6,34],['orchid',72,42,7,31],['digicam',28,63,6,30],['metro',71,63,-4,35],['tea',75,84,6,25],['foil',49,28,8,10],['foil',11,51,-6,9],['foil',53,73,9,9]],
  [['bag',50,46,1,32],['wallet',21,20,-4,24],['keys',50,18,9,21],['buds',80,21,-5,22],['scent',17,46,2,20],['clip',82,45,-11,19],['digicam',23,69,6,24],['diary',79,70,-4,24],['shades',34,87,-4,33],['balm',73,88,-7,29],['foil',50,43,6,8],['foil',64,11,-8,9],['foil',50,74,-5,8]],
];
const startingSpread:Piece[]=pages.flatMap((items,page)=>items.map(([kind,x,y,angle,size],index)=>({
  id:'diary-'+page+'-'+index,kind,x,y,page,angle,size,
})));

const captions=[
  ['AUG 12 — 18','Week 33'],
  ['CAFÉ NOTES','Sat. 17'],
  ['THE PRINT SHOP','01 / 02'],
  ['COLOUR TESTS','02 / 02'],
  ['ON THE WAY','19:42'],
  ['SIDE B','22:00'],
  ['MARCH','24 — 30'],['WHAT’S IN MY BAG','EVERYDAY'],
];
const planner=[
  ['AUG','M  T  W  T  F  S  S\n12 13 14 15 16 17 18\n19 20 21 22 23 24 25'],
  ['12   MON','Buy a new pen'],
  ['13   TUE','✓ pick up film\n✓ walk home'],
  ['14   WED','Cut out the\nblue bits.'],
  ['15   THU','✓ send proofs\n✓ call the printer'],
  ['16   FRI','Print day!'],
  ['17   SAT','Soda with a\ncherry on top.'],
  ['18   SUN','Photo walk'],
];
function Stationery({n}:{n:number}){
  return <div className={'journal-print diary-'+n} aria-hidden="true">
    <div className="diary-head"><strong>● ● ●　{captions[n][0]}</strong><span>{captions[n][1]}</span></div>
    {n===6 && <div className="diary-week march">{['MARCH','24　MON','25　TUE','26　WED','27　THU','28　FRI','29　SAT','30　SUN'].map((day,i)=><div key={day}><strong>{day}</strong>
      {i===0 && <p>{'M  T  W  T  F  S  S\n17 18 19 20 21 22 23\n24 25 26 27 28 29 30'}</p>}
      {i===6 && <p>Slow morning.<br/>Tea for two →</p>}
    </div>)}</div>}
    {n===7 && <>
      <svg className="bag-arrows" viewBox="0 0 100 133"><path d="M38 47Q36 42 31 39l1 4m-1-4 4 1 M50 45l1-5-2 2m2-2 1 3 M62 48l9-8-3 1m3-1-1 3 M32 61q-3-3-7-2l2-2m-2 2 3 1 M68 61l6-1-2-2m2 2-2 2 M35 77l-6 6 3-1m-3 1 1-3 M64 77l6 6-3-1m3 1-1-3 M43 84q-4 10-3 22l-2-3m2 3 2-3 M57 84q8 9 7 22l-2-3m2 3 2-3"/></svg>
      {['cards','keys!','earbuds','perfume','hair clip','digicam','journal','sunnies','lip balm'].map((label,i)=>{
        const [x,y]=[[21,29],[50,27],[80,30],[17,55],[82,54],[23,77],[79,80],[34,94],[73,94]][i];
        return <em key={label} style={{left:x+'%',top:y+'%'}}>{label}</em>
      })}
    </>}
    {n===0 && <div className="diary-week">{planner.map(([day,note])=><div key={day}><strong>{day}</strong><p>{note}</p></div>)}</div>}
    {n===1 && <><p style={{left:'56%',top:'13%'}}>The cherry<br/>went first.</p><i style={{left:'60%',top:'21%'}}>♡ ♡</i><p style={{left:'52%',top:'89%'}}>save this one!</p></>}
    {n===2 && <><i style={{left:'11%',top:'9%'}}>✴</i><p style={{left:'8%',top:'25%'}}>The whole<br/>shop smelled<br/>of ink.</p><p style={{left:'50%',top:'59%'}}>I went in for<br/>one print...</p><p style={{left:'54%',top:'88%'}}>left with five.</p></>}
    {n===3 && <><p style={{left:'58%',top:'15%'}}>Still warm<br/>from the press.</p><p style={{left:'14%',top:'83%'}}>That <u>blue</u> again.</p></>}
    {n===4 && <><p style={{left:'64%',top:'17%'}}>Look up<br/>before<br/>the lights<br/>change.</p><p style={{left:'12%',top:'64%'}}>Last train?</p><i style={{left:'53%',top:'80%'}}>♪</i></>}
    {n===5 && <><p style={{left:'16%',top:'15%'}}>We missed the last train.<br/>They played an encore<br/>and we stayed.</p><svg viewBox="0 0 100 100"><path d="M39 30Q33 36 37 43m-4-3 4 4 2-5"/></svg><p style={{left:'54%',top:'90%'}}>on repeat.</p></>}
  </div>
}

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const spreads = pages.length/2;
function loadPieces(): Piece[] {
  try {
    const current=localStorage.getItem(storageKey);
    const saved = JSON.parse(current ?? localStorage.getItem('fun-play.journal.v1') ?? 'null');
    if (Array.isArray(saved) && saved.every(p => p && Object.hasOwn(materials,p.kind))) {
      if(current!==null)return saved;
      // Only replace a pristine old starter book. Never overwrite a custom layout.
      const previous=JSON.stringify(saved);
      return [initial,[...keepsakes,...initial]].some(set=>JSON.stringify(set)===previous) ? startingSpread : [...saved,...startingSpread.filter(p=>p.page>=6)];
    }
  } catch { /* The journal also works when storage is disabled. */ }
  return startingSpread;
}

function Scrap({kind}: {kind: Material}) {
  const object=Object.keys(objects).indexOf(kind);
  if(object>=0)return <span aria-hidden="true" className="scrap scrap-object" style={{backgroundPosition:(object%4*100/3)+'% '+(Math.floor(object/4)*100/3)+'%'}}/>;
  const index=Object.keys(collage).indexOf(kind);
  if(index>=0)return <span aria-hidden="true" className="scrap scrap-print" style={{backgroundPosition:[3.4,50,96.6][index%3]+'% '+[2.7,50,97.3][Math.floor(index/3)]+'%'}}/>;
  const images = {crane:'title-objects/paper-crane.png', color:'title-objects/swatch-fan.png'};
  return <span className={'scrap scrap-' + kind} aria-hidden="true">
    {kind in images && <img draggable={false} src={'/images/' + images[kind as keyof typeof images]} alt=""/>}
    {kind === 'balloons' && <svg viewBox="0 0 100 118"><rect width="100" height="118" fill="#f7ddab"/><circle cx="50" cy="55" r="37" fill="#f34926"/>{Array.from({length:11},(_,i)=><rect key={i} x="0" y={62+i*5} width="100" height={1+i*.4} fill="#233c70"/>)}</svg>}
    {kind === 'room' && <svg viewBox="0 0 100 118"><rect width="100" height="118" fill="#b0cbd2"/><circle cx="50" cy="59" r="45" fill="#242324"/>{Array.from({length:9},(_,i)=><circle key={i} cx="50" cy="59" r={18+i*3} fill="none" stroke="#484747" strokeWidth=".55"/>)}<circle cx="50" cy="59" r="15" fill="#fd6930"/><circle cx="50" cy="59" r="2" fill="#fcf6df"/></svg>}
    {kind === 'stamp' && <span>✳<small>POST · 25</small></span>}
    {kind === 'flower' && <svg viewBox="0 0 100 100">{Array.from({length:9},(_,i)=><ellipse key={i} cx="50" cy="29" rx="10" ry="25" transform={'rotate('+i*40+' 50 50)'} fill="#fffcdb" stroke="#da835a" strokeWidth="1.2"/>)}<circle cx="50" cy="50" r="13" fill="#ffac21"/></svg>}
    {kind==='star' && <b>✷</b>}
    {kind==='heart' && <svg viewBox="0 0 110 100"><path d="M54 93 Q-7 52 9 21 C17 4 38 2 55 22 C70 -1 98 5 103 26 Q111 54 54 93Z" stroke="#572b25" strokeWidth="4" fill="#fb789c"/><path d="M38 35v11m28-11v11M34 55q19 21 39-1" stroke="#50211a" strokeWidth="4" fill="none" strokeLinecap="round"/></svg>}
    {kind==='cinema' && <><small>ADMIT ONE</small><b>MATINÉE</b><small>ROW G　 014</small><i/></>}
    {kind==='note' && <><small>POST CARD</small><b>Wish you<br/>were here!</b><i>BY AIR MAIL</i></>}
  </span>;
}

export function Journal() {
  const [spread, setSpread] = useState(0);
  const [sheet,setSheet]=useState(0);
  const [mode, setMode] = useState<Mode>('Turn');
  const [pieces, setPieces] = useState(loadPieces);
  const [legacyPaper] = useState(()=>pieces.some(p=>p.page<6) && !pieces.some(p=>p.page<6 && p.id.startsWith('diary-')));
  const [selected, setSelected] = useState('');
  const [zoom, setZoom] = useState(1);
  const [tilt, setTilt] = useState({x:0,y:0});
  const [turn, setTurn] = useState<Fold | null>(null);
  const animation = useRef(0);
  useEffect(() => () => cancelAnimationFrame(animation.current), []);
  const [ghost, setGhost] = useState<{kind:Material; x:number; y:number; width:number} | null>(null);
  const [saveError, setSaveError] = useState(false);
  const sizing = useRef<HTMLDivElement>(null);
  const [coverRatio,setCoverRatio] = useState(1);
  useEffect(()=>{
    const observer=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect;
      if(height)setCoverRatio(width/height);
    });
    observer.observe(sizing.current!);
    return ()=>observer.disconnect();
  },[]);
  const book = useRef<HTMLDivElement>(null);
  const gesture = useRef<{
    width:number; x:number; y:number; leaf:number; direction:number; kind?:Material; piece?:Piece;
    grab:number; orbit:boolean; moved:boolean; dx:number; dy:number;
  } | null>(null);
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(pieces)); }
    catch { setSaveError(true); }
  }, [pieces]);

  function settle(fold:Fold, complete:boolean) {
    const destination = complete ? 1 : 0;
    const next = spread + (complete ? fold.direction : 0);
    const start = performance.now();
    const duration = 190 + Math.abs(destination-fold.progress)*450;
    const animate = (now:number) => {
      const t = clamp((now-start)/duration,0,1);
      if (t === 1) {
        animation.current = 0;
        go(next);
        return;
      }
      const ease = fold.progress === 0 ? t*t*(3-2*t) : 1-(1-t)**3;
      const progress = fold.progress + (destination-fold.progress)*ease;
      const slope = fold.progress === 0 ? .22*Math.sin(progress*Math.PI) : fold.slope*(1-ease);
      setTurn({...fold, progress, slope});
      animation.current = requestAnimationFrame(animate);
    };
    animation.current = requestAnimationFrame(animate);
  }
  function step(direction:number) {
    if (animation.current || gesture.current || spread+direction<0 || spread+direction>spreads) return;
    if (mode !== 'Turn' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      go(spread+direction);
      return;
    }
    settle({leaf:direction===1 ? spread : spread-1, direction, progress:0, grab:.9, slope:0},true);
  }
  function go(next:number) {
    cancelAnimationFrame(animation.current);
    animation.current=0;
    setSpread(clamp(next,0,spreads));
    setTurn(null);
    setSelected('');
    if (next <= 0) { setMode('Turn'); setTilt({x:0,y:0}); setZoom(1); }
  }
  function choose(next:Mode) {
    if (animation.current) return;
    if (next === 'Stick' && !spread) go(1);
    if (next !== 'Orbit') setTilt({x:0,y:0});
    setSelected('');
    setMode(next);
  }
  function begin(event:PointerEvent<HTMLElement>, kind?:Material, piece?:Piece) {
    if (animation.current || !event.isPrimary || event.button !== 0 || !book.current) return;
    event.stopPropagation();
    const bounds = book.current.getBoundingClientRect();
    const rect = event.currentTarget.getBoundingClientRect();
    const direction = !spread || event.clientX > bounds.left + bounds.width/2 ? 1 : -1;
    if (!kind && mode === 'Stick') { setSelected(''); return; }
    if (!kind && mode === 'Turn' && spread === spreads && direction === 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = {
      width:bounds.width, x:event.clientX, y:event.clientY, direction, leaf:direction === 1 ? spread : spread-1,
      grab:clamp((event.clientY-bounds.top)/bounds.height,0,1), kind, piece, orbit:mode === 'Orbit', moved:false,
      dx:piece ? rect.left + rect.width/2 - event.clientX : 0,
      dy:piece ? rect.top + rect.height/2 - event.clientY : 0,
    };
    setSelected(piece?.id ?? '');
  }
  function move(event:PointerEvent) {
    const drag = gesture.current;
    if (!drag || !book.current || !event.isPrimary) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx,dy) < 4) return;
    const width = drag.width;
    if (drag.kind) {
      setGhost({kind:drag.kind, x:event.clientX + drag.dx, y:event.clientY + drag.dy, width:width/2});
    } else if (drag.orbit) {
      setTilt(old=>({x:clamp(old.x-dy*.32,-48,48),y:clamp(old.y+dx*.32,-58,58)}));
      drag.x=event.clientX;
      drag.y=event.clientY;
    } else {
      const travel = clamp(-dx*drag.direction / width,0,1);
      const corner = (drag.grab-.5)*.7;
      const slope = clamp(corner - dy / (width*.42),-.75,.75) * Math.sin(Math.PI*travel)**.65;
      // Compensate for diagonal folds so the grabbed edge tracks the pointer.
      const progress = clamp(travel*(1+slope*slope),0,1);
      setTurn({leaf:drag.leaf, direction:drag.direction, progress, grab:drag.grab, slope});
    }
    drag.moved=true;
  }
  function finish(event:PointerEvent) {
    const drag=gesture.current;
    if (!drag || !book.current || !event.isPrimary) return;
    gesture.current=null;
    setGhost(null);
    if (drag.orbit) return;
    const cancelled = event.type === 'pointercancel';
    if (!drag.kind) {
      if (!drag.moved) {
        if (!cancelled) step(drag.direction);
        return;
      }
      const complete = !cancelled && (drag.x-event.clientX)*drag.direction > drag.width*.18;
      if (turn && !matchMedia('(prefers-reduced-motion: reduce)').matches) settle(turn,complete);
      else go(spread + (complete ? drag.direction : 0));
      return;
    }
    if (cancelled) return;
    if (!drag.moved && drag.piece) return;
    const rect=book.current.getBoundingClientRect();
    const x=drag.moved ? (event.clientX+drag.dx-rect.left)/rect.width : .71;
    const y=drag.moved ? (event.clientY+drag.dy-rect.top)/rect.height : .45;
    if (x<0 || x>1 || y<0 || y>1) return;
    const side=x<.5 ? 0 : 1;
    const item:Piece={
      size:drag.piece?.size, id:drag.piece?.id ?? (legacyPaper?'':'diary-')+crypto.randomUUID(), kind:drag.kind,
      page:(spread-1)*2+side, x:clamp((x*2-side)*100,10,90), y:clamp(y*100,12,88),
      angle:drag.piece?.angle ?? Math.round(Math.random()*24-12),
    };
    setPieces(prev=>[...prev.filter(p=>p.id!==item.id),item]);
    setSelected(item.id);
  }
  function page(number:number) {
    return <div className={'journal-paper ' + (number%2 ? 'right-page' : 'left-page')}>
      <span className="folio">{String(number+1).padStart(2,'0')}</span>
      {!legacyPaper || number>=6 ? <Stationery n={number}/> : <div className={'journal-print print-'+number} aria-hidden="true">
        {number===0 && <><div className="library-slip">FILM ARCHIVE<br/>Nº 025 — 36 EXP.</div><b>after the show</b></>}
        {number===1 && <><div className="postmark">PAR AVION</div><b>paper planes</b></>}
        {number===2 && <><div className="library-slip">SIDE A<br/>90 MIN · STEREO</div><b>Sunday, on repeat</b></>}
        {number===3 && <><div className="negative-label">KODAK　 400　 ▸ 24</div><b>one more shot</b></>}
        {number===4 && <><div className="library-slip">COLOUR STUDIES<br/>PRINT No. 03</div><b>in bloom</b></>}
        {number===5 && <><div className="end-print">With love,<br/>Yue</div><b>keep this page</b></>}
      </div>}
      {pieces.filter(piece=>piece.page===number).map(piece=>
        <button key={piece.id} className="placed-scrap" data-sized={piece.size} aria-label={materials[piece.kind]}
          disabled={mode!=='Stick' || Math.floor(number/2)+1!==spread}
          aria-pressed={selected===piece.id}
          style={{'--piece-size':piece.size ? piece.size+'%' : undefined,left:piece.x+'%', top:piece.y+'%', transform:'translate(-50%,-50%) rotate('+piece.angle+'deg)', opacity:ghost && selected===piece.id ? .2 : 1} as React.CSSProperties}
          onPointerDown={e=>begin(e,piece.kind,piece)} onClick={()=>setSelected(piece.id)}>
          <Scrap kind={piece.kind}/>
        </button>)}
    </div>;
  }

  const closedAmount = turn?.leaf === 0
    ? (turn.direction === 1 ? 1 - turn.progress : turn.progress)
    : spread === 0 ? 1 : 0;
  // Scale the cover instead of relaying out every sticker during the drag.
  const turningCover=turn?.leaf===0;
  const ratio=turningCover ? coverRatio : 1;
  const tools={Turn:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',Stick:'M21 13V7a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h6l8-8Zm0 0h-5a3 3 0 0 0-3 3v5',Orbit:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM2 16c2 4 23-6 20-9l-3-1'};
  return <section className="journal" aria-label="Digital scrapbook"
    onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}>
    <header className="journal-heading">
      <h1>Yue’s scrapbook</h1>
      <div className="journal-zoom">
        <button aria-label="Zoom out" disabled={zoom<=.7} onClick={()=>setZoom(z=>Math.max(.7,z-.15))}>−</button>
        <button title="Reset zoom and tilt" aria-label="Reset zoom and tilt" onClick={()=>{setZoom(1);setTilt({x:0,y:0})}}>{Math.round(zoom*100)}%</button>
        <button aria-label="Zoom in" disabled={zoom>=1.45} onClick={()=>setZoom(z=>Math.min(1.45,z+.15))}>+</button>
      </div>
    </header>
    <div className="journal-stage">
      <div className={'journal-book' + (turningCover ? ' turning' : !spread ? ' closed' : '')} ref={book}
        style={{
          transform:'scale('+(zoom*(1+closedAmount*(ratio-1)))+') rotateX('+tilt.x+'deg) rotateY('+tilt.y+'deg) translateX('+(-27*closedAmount)+'%)',
          transition:turn ? 'none' : undefined,
        }}
        data-mode={mode} onPointerDown={e=>begin(e)}>
        <div aria-hidden="true" ref={sizing} style={{position:'absolute',visibility:'hidden',width:'var(--closed-width)',height:'var(--open-width)',pointerEvents:'none'}}/>
        {closedAmount<1 && <div className="left-binding" aria-hidden="true" style={{opacity:Math.min(1,(1-closedAmount)*6)}}/>}
        <div className="back-board">
          <div className="book-inserts" aria-hidden="true">
            <i/><i/><i/><i/><i/>
            <i className="binding-stub">FILM LOG　400 TX　36 EXP.</i>
            <i className="binding-card">Archives　 /　 2026</i>
            <i className="binding-label">SOUVENIRS</i>
          </div>
          {(spread===spreads || turn?.leaf===spreads-1) && page(pages.length-1)}
        </div>
        {Array.from({length:spreads},(_,leaf)=>{
          // Only the turning sheet and its two neighbours can be seen.
          if(turn ? Math.abs(leaf-turn.leaf)>1 : leaf!==spread && leaf!==spread-1) return null;
          const flipped=leaf<spread;
          const fold=turn?.leaf===leaf ? foldStyle(turn) : null;
          const front=leaf===0 ? <button className="journal-cover" aria-label="Open scrapbook" tabIndex={spread ? -1 : 0}
                onClick={e=>{if(e.detail===0) step(1)}}><img draggable={false} src="/images/journal-archive.jpg" alt="Yue’s Scrapbook, a tabbed archive folder with a blue paper cover sheet"/></button> : page(leaf*2-1);
          return <div className={fold ? 'journal-leaf curling '+(turn.direction>0?'forward':'reverse') : flipped ? 'journal-leaf turned' : 'journal-leaf'} key={leaf} style={{
            ...(fold ? fold.style : {transform:flipped?'translateX(-100%)':'none'}),
            zIndex:fold ? 10 : flipped ? leaf+1 : spreads-leaf,
            transition:'none',
          }}>
            {fold ? fold.bands.map(({back,style},index)=>
              <div key={index} aria-hidden="true" className={back?'leaf-back':'leaf-front'} style={style}>
                {back ? page(leaf*2) : front}
              </div>
            ) : <>
              {flipped ? <div className="leaf-back">{page(leaf*2)}</div>
                : <div className="leaf-front">{front}</div>}
            </>}

          </div>;
        })}
      {closedAmount<1 && <div className="wire" aria-hidden="true" style={{opacity:Math.min(1,(1-closedAmount)*3)}}>{Array.from({length:21},(_,i)=><i key={i}/>)}</div>}
      </div>
    </div>
    <div className="journal-tools">
      {mode==='Stick' && <div className="scrap-tray" aria-label="Scrapbook materials">
        <button aria-label="Previous stickers" onClick={()=>setSheet((sheet+2)%3)}>‹</button>
        {(Object.keys(materials) as Material[]).slice(sheet*14,sheet*14+14).map(kind=>
          <button key={kind} aria-label={'Add '+materials[kind]} title={materials[kind]} onPointerDown={e=>begin(e,kind)}
            onClick={e=>{if(e.detail===0) {
              const item={kind,id:(legacyPaper?'':'diary-')+crypto.randomUUID(),page:spread*2-1,x:48,y:50,angle:0};
              setPieces(prev=>[...prev,item]); setSelected(item.id);
            }}}><Scrap kind={kind}/></button>)}
        <button aria-label="Next stickers" onClick={()=>setSheet((sheet+1)%3)}>›</button>
      </div>}
      {selected && mode==='Stick' && <div className="scrap-edit">
        <button onClick={()=>setPieces(prev=>prev.map(p=>p.id===selected ? {...p,angle:p.angle+15} : p))}>Rotate ↻</button>
        <button onClick={()=>{setPieces(prev=>prev.filter(p=>p.id!==selected));setSelected('')}}>Remove</button>
      </div>}
      <div className="journal-hint">{saveError ? 'Storage unavailable' : mode==='Orbit' ? 'Drag to tilt' : mode==='Stick' ? 'Tap or drag a sticker' : !spread ? 'Drag the cover to open' : 'Drag a corner to turn'}</div>
      <nav aria-label="Scrapbook controls">
        {(['Turn','Stick','Orbit'] as Mode[]).map(name=><button key={name} aria-pressed={mode===name} onClick={()=>choose(name)}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d={tools[name]}/></svg>{name}
        </button>)}
      </nav>
      <div className="journal-pager">
        <button onClick={()=>spread > 1 ? go(0) : step(spread ? -1 : 1)}>{spread ? 'Cover' : 'Open'}</button>
        {spread>0 && <>
        <button aria-label="Previous spread" onClick={()=>step(-1)}>←</button>
        <span>{spread} / {spreads}</span>
        <button aria-label="Next spread" disabled={spread===spreads} onClick={()=>step(1)}>→</button>
        </>}
      </div>
    </div>
    {ghost && <div className="scrap-ghost" style={{left:ghost.x,top:ghost.y,width:ghost.width}}><Scrap kind={ghost.kind}/></div>}
  </section>;
}
