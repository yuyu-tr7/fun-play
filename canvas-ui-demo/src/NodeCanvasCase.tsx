import { ProjectHeading } from './Portfolio';
import {useEffect,useState, type ReactNode} from 'react';
import './node-canvas-case.css';

const chapters=[['beginning','The starting point'],['canvas','A shared canvas'],['nodes','Connected steps'],['asset-library','Asset library'],['canvas-community','Canvas community'],['workspace','The workspace'],['project-overview','Project overview'],['design-system','Design system']];
const featureStudies = [
 { image: 'camera', title: 'Camera angle', caption: 'Rotate, tilt and zoom the camera around an image. Set the viewpoint visually before generating another version.', alt: 'Selected illustration beside a spherical camera control and rotation, tilt and zoom settings' },
 { image: 'connections', title: 'Node inputs and saved assets', caption: 'Connect an image and an audio track to a video node. Save the output to the asset library so it can be used again beyond this canvas.', alt: 'Image and audio nodes connected to a video with Save to assets library in its context menu' },
 { image: 'timeline', title: 'Editing on the timeline', caption: 'Arrange video and music on a timeline, preview them together and choose a landscape, portrait or square format for the edit.', alt: 'Video editing concept with music, a clip strip and landscape, portrait and square formats' },
 { image: 'agent', title: 'Agent workflow preview', caption: 'Describe what you want to make. The agent proposes a workflow you can review on the canvas before continuing.', alt: 'Agent workflow prompt with a planning panel and workflow preview' },
];
function ChapterIntro({number, label, title, children}: {number: string; label: string; title: string; children: ReactNode}) {
 return <header className="node-chapter-intro">
  <div>
   <span className="node-kicker">{number} / {label}</span>
   <h2>{title}</h2>
  </div>
  <div className="node-chapter-copy">{children}</div>
 </header>;
}

export function NodeCanvasCase(){
 useEffect(()=>{
  const id = window.location.hash.slice(1);
  if (id === 'feature-studies' || id === 'agent-node' || chapters.some(([chapter]) => chapter === id)) document.getElementById(id)?.scrollIntoView();
 },[]);
 const [active,setActive]=useState('beginning');
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id)},{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('[data-case-chapter]').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
 return <article className="project-detail node-case" id="top">
 <ProjectHeading slug="floating-type"/>
 <div className="project-layout">
 <aside className="project-facts"><div className="fact-about"><span>About</span><p>Text, images, audio and video share a workspace. Each connection shows what a node takes in and where its output goes.</p></div><dl><div><dt>Collection</dt><dd>Product design</dd></div><div><dt>Focus</dt><dd>Canvas &amp; workflows</dd></div><div><dt>Product</dt><dd>Framia</dd></div></dl><a className="try-link" href="#beginning">Explore the process ↘</a></aside>
 <div className="project-media node-case-body">
 <figure className="node-case-hero project-panel">
  <a className="node-original-link" href="/images/node-canvas-story.png" target="_blank" rel="noreferrer">
   <img width="2946" height="1292" src="/images/node-canvas-story.png" alt="Five connected image nodes for fashion references and outputs"/>
  </a>
  <figcaption className="node-hero-caption">
   <span>Framia canvas</span>
   <span>Image references and variations</span>
  </figcaption>
 </figure>
 <section id="beginning" data-case-chapter className="project-panel">
  <ChapterIntro number="01" label="Starting point" title="Image and video generation">
   <p>The first version had separate tools for images and video. Each task started with a prompt and a model, and ended with a result.</p>
  </ChapterIntro>
  <div className="node-early-demo" aria-label="Illustration of the initial generation flow">
   <div><span className="node-video-label">Image exploration</span><video className="node-demo-video" src="/videos/node-image-demo.mp4" aria-label="Image generation motion example" autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches} muted loop playsInline controls preload="metadata"/></div>
   <div><span className="node-video-label">Motion exploration</span><video className="node-demo-video" src="/videos/node-video-demo.mp4" aria-label="Magical orb motion example" autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches} muted loop playsInline controls preload="metadata"/></div>
  </div>
 </section>
 <section id="canvas" data-case-chapter className="project-panel">
  <ChapterIntro number="02" label="Freeform canvas" title="A workspace for comparing drafts">
   <p>We brought both tools into one canvas. People could put character studies, scenes and clips side by side and see what worked together.</p>
  </ChapterIntro>
  <figure><img loading="lazy" src="/images/node-free-canvas.png" alt="Framia canvas with scenes, characters, props and video clips arranged together"/><figcaption>Scenes, characters, props and clips in a single workspace.</figcaption></figure>
  <div className="node-editorial-note"><span>What the canvas needed next</span><p>Putting two versions side by side made them easier to compare. Once a project had several variations, it was harder to tell which source each version came from.</p></div>
 </section>
 <section id="nodes" data-case-chapter className="project-panel">
  <ChapterIntro number="03" label="Node canvas" title="Making the connections visible">
   <p>Assets and generation steps became nodes. A connection shows which reference went into a result. Branching from the same reference gives another version a place to sit.</p>
  </ChapterIntro>
  <figure><img loading="lazy" src="/images/collection-01-cover.png" alt="Connected text, image and video nodes in Framia"/><figcaption>A text prompt and image references feed into video generation.</figcaption></figure>
    <div className="node-feature-studies" id="feature-studies">
     <h3>Canvas feature studies</h3>
     <div className="node-feature-grid">{featureStudies.map(({image, title, caption, alt}) => {
      const src = '/images/node-feature-' + image + '.png';
      return <figure key={image}>
       <a className="node-original-link" href={src} target="_blank" rel="noreferrer"><img loading="lazy" src={src} alt={alt}/></a>
       <figcaption><h4>{title}</h4><p>{caption}</p></figcaption>
      </figure>;
     })}</div>
    </div>
    <div className="node-feature-studies node-agent-studies" id="agent-node">
     <h3>Agent node</h3>
     <p className="node-agent-intro">Connect a reference image to an Expert node. The image stays visible beside the expert’s text and image outputs.</p>
     <div className="node-feature-grid">
      <figure><a className="node-original-link" href="/images/node-feature-agent-add.png" target="_blank" rel="noreferrer"><img loading="lazy" src="/images/node-feature-agent-add.png" alt="Add node menu with Expert selected and a personalized expert introduction"/></a><figcaption><span className="node-feature-number">01 / ADD AN EXPERT</span><h4>Start with an Expert node</h4><p>Choose Expert from the Add node menu to place an agent alongside your text, images, audio and video.</p></figcaption></figure>
      <figure><a className="node-original-link" href="/images/node-feature-agent-connected.png" target="_blank" rel="noreferrer"><img loading="lazy" src="/images/node-feature-agent-connected.png" alt="An input image connected to an Expert node with expert choices and separate text and image outputs"/></a><figcaption><span className="node-feature-number">02 / CONNECT &amp; CREATE</span><h4>Give the agent a reference</h4><p>Connect an image and choose a specialist, such as Creative Reviewer, Video Recreator or Prompt Refiner. Text and image outputs appear as separate nodes, ready for the next step.</p></figcaption></figure>
     </div>
    </div>
   </section>
   <section id="asset-library" data-case-chapter className="project-panel">
    <ChapterIntro number="04" label="Asset library" title="Using an asset again">
     <p>Save a take to the asset library and find it from another canvas. That makes it possible to pick up a familiar shot and use it as a reference in the next sequence.</p>
    </ChapterIntro>
    <figure>
     <div className="node-asset-pair">
      <img className="asset-cover" loading="lazy" width="1546" height="1028" src="/images/collection-03-cover.png" alt="Framia asset library interface"/>
      <img loading="lazy" width="1682" height="1100" src="/images/asset-library-list.png" alt="Asset library list with three files selected and the Move to folder menu open"/>
     </div>
     <figcaption>The asset library in Framia.</figcaption>
    </figure>
   </section>
   <section id="canvas-community" data-case-chapter className="project-panel">
    <ChapterIntro number="05" label="Canvas community" title="Discovering work made in Framia"><p>Framia TV collects films and featured canvases. The Contest tab sits alongside it for people looking for a brief or an event.</p></ChapterIntro>
    <div className="node-community-views">
     <figure><a className="node-original-link" href="/images/node-community-discover.png" target="_blank" rel="noreferrer"><img loading="lazy" src="/images/node-community-discover.png" alt="Framia TV community gallery with search and categories for featured canvases, films, animation and short-form dramas"/></a><figcaption><h3>Discover what others are making</h3><p>Framia TV brings projects into a browsable gallery. Search for a work or explore Featured Canvas, Film, Animation and Short-form Dramas, with each project linked to its creator.</p></figcaption></figure>
     <figure><a className="node-original-link" href="/images/node-community-contests.png" target="_blank" rel="noreferrer"><img loading="lazy" src="/images/node-community-contests.png" alt="Community Contest tab showing monthly rewards, a global festival fellowship and a creator partner program"/></a><figcaption><h3>Challenges and creator programs</h3><p>The Contest tab brings together monthly challenges, festival opportunities and creator programs. Each entry has a dedicated details link so creators can explore what is involved.</p></figcaption></figure>
    </div>
   </section>
   <section id="workspace" data-case-chapter className="project-panel"><ChapterIntro number="06" label="The workspace" title="The finished film and its process"><p>A project page puts the finished film up front. View the process shows the canvas behind it, and Clone project lets readers start from a copy.</p></ChapterIntro><figure><img loading="lazy" src="/images/node-community.png" alt="Framia community page displaying The Usual Table with links to its process and project"/><figcaption>A community project page, with the finished work and a way to view its process.</figcaption></figure></section>
   <section id="project-overview" data-case-chapter className="project-panel"><ChapterIntro number="07" label="Project overview" title="The design file"><p>The file brings together node components, screen explorations and variations of the canvas.</p></ChapterIntro><figure><a className="node-original-link" href="/images/node-project-overview-v2.png" target="_blank" rel="noreferrer" aria-label="Open full project design screenshot"><img loading="lazy" src="/images/node-project-overview-v2.png" alt="Full project design file showing component families and screen explorations"/></a><figcaption>Component library and screen explorations. <a href="/images/node-project-overview-v2.png" target="_blank" rel="noreferrer">View full image ↗</a></figcaption></figure></section>
   <section id="design-system" data-case-chapter className="project-panel"><ChapterIntro number="08" label="Design system" title="Color, typography and spacing"><p>The foundation sheets show how color and type work in light and dark themes, alongside spacing and corner radius examples.</p></ChapterIntro>
   <div className="node-foundations">{[{name:'Color',src:'/images/node-system-colors-v2.png',caption:'Brand, text and surface colors across light and dark themes.',alt:'Framia color specifications and archived color showcase'},{name:'Typography',src:'/images/node-system-typography-v2.png',caption:'Current type styles alongside the archived typography study.',alt:'Framia typography specifications with light and dark examples'},{name:'Spacing & Radius',src:'/images/node-system-spacing.png',caption:'Spacing and corner-radius scales, with interface examples.',alt:'Framia spacing and radius specifications with example cards'}].map(item=><figure key={item.name}><div className="panel-caption"><span>{item.name}</span><a href={item.src} target="_blank" rel="noreferrer">View full image ↗</a></div><a className="node-original-link" href={item.src} target="_blank" rel="noreferrer" aria-label={`Open ${item.name.toLowerCase()} design system screenshot`}><img loading="lazy" src={item.src} alt={item.alt}/></a><figcaption>{item.caption}</figcaption></figure>)}</div>
   <div className="node-case-end"><span>Framia / Node canvas</span><a href="#top">Back to top ↑</a></div></section>
  </div>
 <nav className="project-index" aria-label="Project chapters">{chapters.map(([id,label],i)=><a key={id} href={`#${id}`} aria-label={label} aria-current={active===id?'location':undefined}><span className="index-rule" aria-hidden="true"/><span className="index-tooltip">{label}</span><span className="index-tile">{i===0?<span aria-hidden="true">▷</span>:<img src={['','/images/node-free-canvas.png','/images/collection-01-cover.png','/images/collection-03-cover.png','/images/node-community-discover.png','/images/node-community.png','/images/node-project-overview-v2.png','/images/node-system-colors-v2.png'][i]} alt=""/>}</span><span className="index-name">{String(i+1).padStart(2,'0')}</span></a>)}</nav>
 </div>
 </article>
}
