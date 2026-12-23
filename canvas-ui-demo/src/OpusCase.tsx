import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ChapterIntro, ProjectHeading } from './Portfolio';
import './opus-case.css';

const OpusEditor = lazy(() => import('./OpusEditor'));
const chapters = [
  { id: 'opus-workspace', label: 'The transcript', title: 'Find the opening line' },
  { id: 'opus-motion', label: 'The timeline', title: 'Time the cut to the voice' },
];

export function OpusCase() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(chapters[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { rootMargin: '-15% 0px -55% 0px' });
    root.current!.querySelectorAll('[data-case-chapter]').forEach(section => observer.observe(section));
    const target = document.getElementById(location.hash.slice(1));
    if (target && root.current?.contains(target)) target.scrollIntoView();
    return () => observer.disconnect();
  }, []);

  return <article ref={root} className="project-detail node-case opus-case" id="top">
    <ProjectHeading slug="opus-clip"/>
    <div className="project-layout">
      <aside className="project-facts">
        <div className="fact-about">
          <span>About</span>
          <p>A good moment in a podcast can depend on a question asked minutes earlier. The editor helps you decide where to start the clip and how much context to keep.</p>
        </div>
        <dl>
          <div><dt>Collection</dt><dd>Product design</dd></div>
          <div><dt>Focus</dt><dd>Video editing</dd></div>
          <div><dt>Product</dt><dd>OpusClip</dd></div>
        </dl>
        <a className="try-link" href="#opus-workspace">Explore the process ↘</a>
      </aside>
      <div className="project-media node-case-body">
        <figure id="opus-overview" className="node-case-hero project-panel">
          <a className="node-original-link" href="/images/opus-monitor.png" target="_blank" rel="noreferrer">
            <img src="/images/opus-monitor.png" width="1514" height="830" alt="OpusClip editing workspace on a desktop monitor"/>
          </a>
          <figcaption className="node-hero-caption"><span>OpusClip editor</span><span>Transcript, vertical preview and timeline</span></figcaption>
        </figure>
        {chapters.map(({id, label, title}, index) => <section key={id} id={id} data-case-chapter className="project-panel">
          <ChapterIntro number={String(index + 1).padStart(2, '0')} label={label} title={title}>
            {id === 'opus-workspace'
              ? <p>In this interview, the guest opens with “I think that’s a tough question.” Read back a few lines and the question comes into focus. How do you make an ordinary moment interesting on camera? Keeping that question gives the answer a beginning.</p>
              : <p>With the exchange in place, play it back. A cutaway can show what the speaker means, but a second too early and you miss their reaction. The timeline lets you move the cutaway while watching the vertical frame.</p>}
          </ChapterIntro>
          {id === 'opus-workspace' ? <figure>
            <a className="node-original-link" href="/images/opus-editor.png" target="_blank" rel="noreferrer">
              <img src="/images/opus-editor.png" width="2884" height="1778" alt="Interview transcript beside a split-screen portrait preview with captions"/>
            </a>
            <figcaption>Both speakers share the 9:16 frame, with captions between them.</figcaption>
          </figure> : <figure>
            <Suspense fallback={<div className="opus-editor-preview" role="status" aria-label="Loading editor demonstration"/>}>
              <OpusEditor/>
            </Suspense>
            <figcaption>Editor demo · Adding B-roll above the original footage.</figcaption>
          </figure>}
        </section>)}
        <div className="node-case-end">
          <a href="https://www.opus.pro/" target="_blank" rel="noreferrer">Visit OpusClip ↗</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      <nav className="project-index" aria-label="Project chapters">
        {chapters.map(({id, label}, index) => <a key={id} href={'#' + id} aria-label={label} aria-current={active === id ? 'location' : undefined}>
          <span className="index-rule" aria-hidden="true"/>
          <span className="index-tooltip">{label}</span>
          <span className="index-tile">{id === 'opus-motion' ? <span aria-hidden="true">▷</span> : <img src="/images/opus-editor.png" alt=""/>}</span>
          <span className="index-name">0{index + 1}</span>
        </a>)}
      </nav>
    </div>
  </article>;
}
