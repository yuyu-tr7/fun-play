import { useEffect, useRef, useState } from 'react';

const chapters = [
 { id: 'brief', label: 'The brief', title: 'Start with a page you can picture',
   image: '/images/enter-workspace.webp', alt: 'Enter editor with a conversation on the left and a live website preview on the right',
   copy: 'A brief for a collection site might start with a few product photos and a request for a simple catalogue. In Enter, those references can go straight into the conversation. The first build gives you a page to react to.' },
 { id: 'preview', label: 'Website preview', title: 'Give feedback on the first draft',
   image: '/images/vibe-preview.png', alt: 'Common Ground furniture catalogue beside a conversation with image references',
   copy: 'In the Common Ground study, adding reference images gives the next request a clear direction. The catalogue stays beside the conversation, with its product grid and filters in view as you decide what to change.' },
 { id: 'code', label: 'Code view', title: 'Follow a change into the code',
   image: '/images/vibe-code.png', alt: 'Enter file tree and HeroSection.tsx open beside the same conversation',
   copy: 'When a detail needs a closer look, switch the preview to code. Here, HeroSection.tsx is open beside the same conversation. You can inspect the component, review the changes, then return to the page before publishing.' },
];

export function EnterCase() {
 const root = useRef<HTMLElement>(null);
 const [active, setActive] = useState('brief');
 useEffect(() => {
  const sections = root.current!.querySelectorAll<HTMLElement>('[data-case-chapter]');
  const observer = new IntersectionObserver(entries => {
   for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
  }, { rootMargin: '-15% 0px -55% 0px' });
  sections.forEach(section => {
   observer.observe(section);
   if ('#' + section.id === location.hash) section.scrollIntoView();
  });
  return () => observer.disconnect();
 }, []);

 return <article ref={root} className="project-detail node-case" id="top">
  <header className="project-title"><span>SELECTED PROJECT / 04</span><h1>Enter</h1></header>
  <div className="project-layout">
   <aside className="project-facts">
    <div className="fact-about"><span>About</span><p>Enter is a workspace for building websites and apps through conversation. This study follows a catalogue from its first visual references to the code behind the page.</p></div>
    <dl><div><dt>Collection</dt><dd>Product design</dd></div><div><dt>Focus</dt><dd>Vibe coding</dd></div><div><dt>Product</dt><dd>Enter</dd></div></dl>
    <a className="try-link" href="#brief">Explore the workspace ↘</a>
   </aside>
   <div className="project-media node-case-body">
    {chapters.map((chapter, i) => <section key={chapter.id} id={chapter.id} data-case-chapter className="project-panel">
     <div className="node-chapter-intro">
      <span className="node-kicker">0{i + 1} / {chapter.label.toUpperCase()}</span>
      <h2>{chapter.title}</h2><div className="node-chapter-copy"><p>{chapter.copy}</p></div>
     </div>
     <figure><a className="node-original-link" href={chapter.image} target="_blank" rel="noreferrer"><img src={chapter.image}  alt={chapter.alt}/></a>
      {chapter.id === 'brief' && <figcaption>Product reference · <a href="https://convergeai.com/enter" target="_blank" rel="noreferrer">Enter by Converge.AI ↗</a></figcaption>}
     </figure>
    </section>)}
    <div className="node-case-end"><span>Enter</span><a href="#top">Back to top ↑</a></div>
   </div>
   <nav className="project-index" aria-label="Project chapters">
    {chapters.map((chapter, i) => <a key={chapter.id} href={'#' + chapter.id} aria-label={chapter.label} aria-current={active === chapter.id ? 'location' : undefined}>
     <span className="index-rule" aria-hidden="true"/><span className="index-tooltip">{chapter.label}</span>
     <span className="index-tile"><img src={chapter.image} alt=""/></span><span className="index-name">0{i + 1}</span>
    </a>)}
   </nav>
  </div>
 </article>;
}
