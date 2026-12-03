import {useEffect,useState} from 'react';
import './node-canvas-case.css';

const chapters=[['beginning','The starting point'],['canvas','A shared canvas'],['nodes','Connected steps'],['asset-library','Asset library'],['workspace','The workspace'],['project-overview','Project overview'],['design-system','Design system']];
const featureStudies = [
 { image: 'camera', caption: 'Adjust the camera angle with rotation, tilt and zoom controls.', alt: 'Selected illustration beside a spherical camera control' },
 { image: 'connections', caption: 'Connect image and audio inputs to a video node, then save the result to the asset library.', alt: 'Image and audio nodes connected to a video with its context menu open' },
 { image: 'timeline', caption: 'Arrange music and video on a timeline and choose a format for playback.', alt: 'Video editing concept with music, a clip strip and landscape, portrait and square formats' },
 { image: 'agent', caption: 'Describe a task to the agent and preview the workflow it proposes.', alt: 'Agent workflow prompt with a planning panel and workflow preview' },
];
export function NodeCanvasCase(){
 useEffect(()=>{
  const id = window.location.hash.slice(1);
  if (id === 'feature-studies' || chapters.some(([chapter]) => chapter === id)) document.getElementById(id)?.scrollIntoView();
 },[]);
 const [active,setActive]=useState('beginning');
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id)},{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('[data-case-chapter]').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
 return <article className="project-detail node-case" id="top">
 <header className="project-title"><span>SELECTED PROJECT / 01</span><h1>Node canvas</h1></header>
 <div className="project-layout">
 <aside className="project-facts"><div className="fact-about"><span>About</span><p>Framia began with image and video generation. This project follows its move into a shared canvas, and then into connected workflows.</p></div><dl><div><dt>Collection</dt><dd>Product design</dd></div><div><dt>Focus</dt><dd>Canvas &amp; workflows</dd></div><div><dt>Product</dt><dd>Framia</dd></div></dl><a className="try-link" href="#beginning">Explore the process ↘</a><p className="fact-foot">From generation to connected workflows.</p></aside>
 <div className="project-media node-case-body">
 <figure className="node-case-hero project-panel"><div className="panel-caption"><span>NODE CANVAS</span><span>FRAMIA</span></div><img src="/images/node-canvas-story.png" alt="Connected image nodes showing people, clothing and visual references"/><figcaption>Node canvas concept — making the relationships between assets visible.</figcaption></figure>
   <section id="beginning" data-case-chapter className="project-panel"><div className="node-chapter-intro"><div><span className="node-kicker">01 / STARTING POINT</span><h2>Image and video generation</h2></div><div className="node-chapter-copy"><p>The first version offered image and video generation. Write a prompt, choose a model, get a result. For a single task, the path was straightforward.</p><p>But a good image could also be the start of something else.</p></div></div><div className="node-early-demo" aria-label="Illustration of the initial generation flow"><div><span className="node-video-label">Image exploration</span><video className="node-demo-video" src="/videos/node-image-demo.mp4" aria-label="Image generation motion example" autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches} muted loop playsInline controls preload="metadata"/></div><div><span className="node-video-label">Motion exploration</span><video className="node-demo-video" src="/videos/node-video-demo.mp4" aria-label="Magical orb motion example" autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches} muted loop playsInline controls preload="metadata"/></div></div></section>
   <section id="canvas" data-case-chapter className="project-panel"><div className="node-chapter-intro"><div><span className="node-kicker">02 / FREEFORM CANVAS</span><h2>Working on a shared canvas</h2></div><div className="node-chapter-copy"><p>We brought image and video generation into a freeform canvas. Instead of looking through separate generation histories, people could place their work side by side, compare it, arrange it and keep trying.</p></div></div><figure><img loading="lazy" src="/images/node-free-canvas.png" alt="Framia canvas with scenes, characters, props and video clips arranged together"/><figcaption>Scenes, characters, props and clips, arranged in one workspace.</figcaption></figure><div className="node-editorial-note"><span>From arrangement to connection</span><p>The canvas made it easier to compare directions. But as people tried more variations, they needed to see how one result led to another—and keep those paths open.</p></div></section>
   <section id="nodes" data-case-chapter className="project-panel"><div className="node-chapter-intro"><div><span className="node-kicker">03 / NODE CANVAS</span><h2>Connecting the steps</h2></div><div className="node-chapter-copy"><p>That led us to the node canvas. Assets and generation steps became nodes. Connections showed what each step used, where a result came from and what followed it.</p></div></div><figure><img loading="lazy" src="/images/collection-01-cover.png" alt="Connected text, image and video nodes in Framia"/><figcaption>Text, images and video connected in one workspace.</figcaption></figure><div className="node-editorial-note"><span>References, branches, next steps</span><p>A connection keeps the source visible. A branch leaves room for another attempt. An image can become the starting point for a video, without losing the work that came before it.</p></div>
    <div className="node-feature-studies" id="feature-studies">
     <h3>Canvas feature studies</h3>
     <div className="node-feature-grid">{featureStudies.map(({image, caption, alt}) => {
      const src = '/images/node-feature-' + image + '.png';
      return <figure key={image}>
       <a className="node-original-link" href={src} target="_blank" rel="noreferrer"><img loading="lazy" src={src} alt={alt}/></a>
       <figcaption>{caption}</figcaption>
      </figure>;
     })}</div>
    </div>
   </section>
   <section id="asset-library" data-case-chapter className="project-panel">
    <div className="node-chapter-intro">
     <div><span className="node-kicker">04 / ASSET LIBRARY</span><h2>Working with saved assets</h2></div>
     <div className="node-chapter-copy"><p>A single canvas can hold several takes on the same scene. The asset library gives those images and clips a home beyond that canvas. When a new sequence calls for a familiar shot, you can find it in the library and use it as a reference for the next generation.</p></div>
    </div>
    <figure>
     <div className="node-asset-pair">
      <img className="asset-cover" loading="lazy" width="1546" height="1028" src="/images/collection-03-cover.png" alt="Framia asset library interface"/>
      <img loading="lazy" width="1682" height="1100" src="/images/asset-library-list.png" alt="Asset library list with three files selected and the Move to folder menu open"/>
     </div>
     <figcaption>The asset library in Framia.</figcaption>
    </figure>
   </section>
   <section id="workspace" data-case-chapter className="project-panel"><div className="node-chapter-intro"><div><span className="node-kicker">05 / THE WORKSPACE</span><h2>Sharing the work</h2></div><div className="node-chapter-copy"><p>The node canvas keeps the space to arrange and compare work, while making the connections between steps visible. The aim is simple: when someone wants to try again, they have a place to pick up from.</p></div></div><figure><img loading="lazy" src="/images/node-community.png" alt="Framia community page displaying The Usual Table with links to its process and project"/><figcaption>A community project page, with the finished work and a way to view its process.</figcaption></figure></section>
   <section id="project-overview" data-case-chapter className="project-panel"><div className="node-chapter-intro"><span className="node-kicker">06 / PROJECT OVERVIEW</span><h2>The project, laid out</h2><div className="node-chapter-copy"><p>A view across the design file: node components on the left, with screens and interface variations arranged alongside them.</p></div></div><figure><a className="node-original-link" href="/images/node-project-overview-v2.png" target="_blank" rel="noreferrer" aria-label="Open full project design screenshot"><img loading="lazy" src="/images/node-project-overview-v2.png" alt="Full project design file showing component families and screen explorations"/></a><figcaption>Component library and screen explorations. <a href="/images/node-project-overview-v2.png" target="_blank" rel="noreferrer">View full image ↗</a></figcaption></figure></section>
   <section id="design-system" data-case-chapter className="project-panel"><div className="node-chapter-intro"><span className="node-kicker">07 / DESIGN SYSTEM</span><h2>Color, typography and spacing</h2><div className="node-chapter-copy"><p>The foundations behind the interface: color roles for light and dark themes, type styles for headings and everyday UI, and shared spacing and corner-radius scales.</p></div></div>
   <div className="node-foundations">{[{name:'Color',src:'/images/node-system-colors-v2.png',caption:'Brand, text and surface colors across light and dark themes.',alt:'Framia color specifications and archived color showcase'},{name:'Typography',src:'/images/node-system-typography-v2.png',caption:'Current type styles alongside the archived typography study.',alt:'Framia typography specifications with light and dark examples'},{name:'Spacing & Radius',src:'/images/node-system-spacing.png',caption:'Spacing and corner-radius scales, with interface examples.',alt:'Framia spacing and radius specifications with example cards'}].map(item=><figure key={item.name}><div className="panel-caption"><span>{item.name}</span><a href={item.src} target="_blank" rel="noreferrer">View full image ↗</a></div><a className="node-original-link" href={item.src} target="_blank" rel="noreferrer" aria-label={`Open ${item.name.toLowerCase()} design system screenshot`}><img loading="lazy" src={item.src} alt={item.alt}/></a><figcaption>{item.caption}</figcaption></figure>)}</div>
   <div className="node-case-end"><span>Framia / Node canvas</span><a href="#top">Back to top ↑</a></div></section>
  </div>
 <nav className="project-index" aria-label="Project chapters">{chapters.map(([id,label],i)=><a key={id} href={`#${id}`} aria-label={label} aria-current={active===id?'location':undefined}><span className="index-rule" aria-hidden="true"/><span className="index-tooltip">{label}</span><span className="index-tile">{i===0?<span aria-hidden="true">▷</span>:<img src={['','/images/node-free-canvas.png','/images/collection-01-cover.png','/images/collection-03-cover.png','/images/node-community.png','/images/node-project-overview-v2.png','/images/node-system-colors-v2.png'][i]} alt=""/>}</span><span className="index-name">{String(i+1).padStart(2,'0')}</span></a>)}</nav>
 </div>
 </article>
}
