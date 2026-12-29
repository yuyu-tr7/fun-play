import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ChapterIntro, ProjectHeading } from './Portfolio';
import './opus-case.css';

const OpusEditor = lazy(() => import('./OpusEditor'));
const studies = [
  {
    image: 'words', title: 'Word selection', width: 1222, height: 742,
    alt: 'A menu beside the selected phrase “passes by” in the transcript',
    caption: 'The menu opens beside the selected words. Separate actions let editors remove a caption alone or cut the matching footage too.',
  },
  {
    image: 'enhance', title: 'Speech cleanup', width: 1220, height: 744,
    alt: 'AI Enhance panel with controls for filler words, pauses and voice enhancement',
    caption: 'Removing filler words or pauses can affect the whole clip. These controls sit in a side panel so the transcript stays visible for review.',
  },
  {
    image: 'timeline', title: 'Timeline layout', width: 1220, height: 744,
    alt: 'Expanded timeline with text, transitions and B-roll on tracks above the interview',
    caption: 'The timeline folds away while you read. Expand it to line up text, transitions and cutaways against the same playhead.',
  },
  {
    image: 'captions', title: 'Caption styles', width: 946, height: 576,
    alt: 'Caption presets with sample text beside the vertical interview preview',
    caption: 'Each preset shows a short phrase in its own type and colors. The portrait preview keeps both faces in view while you compare styles.',
  },
  {
    image: 'music', title: 'Music selection', width: 850, height: 512,
    alt: 'Music browser with filters, track durations and a playback indicator',
    caption: 'Track length and playback controls sit together in each row, so editors can listen to a track before adding it to the cut.',
  },
  {
    image: 'brand', title: 'Brand templates', width: 768, height: 472,
    alt: 'Brand templates showing aspect ratios, sample captions and color swatches',
    caption: 'Each template pairs a format with a caption sample and palette. Editors can check the fit for a vertical or square clip and save changes for the next one.',
  },
];

const chapters = [
  { id: 'opus-workspace', label: 'The transcript', title: 'Find the opening line' },
  { id: 'opus-motion', label: 'The timeline', title: 'Time the cut to the voice' },
  { id: 'opus-process', label: 'Design studies', title: 'Where should each tool live?' },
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
        <a className="try-link" href="https://www.opus.pro/" target="_blank" rel="noreferrer">Visit OpusClip</a>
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
            {id === 'opus-process'
              ? <p>These six drafts explore how to keep the interview visible as the tools change. Word edits stay close to the transcript, clip settings open on the right, and timing controls slide in below the preview.</p>
              : id === 'opus-workspace'
              ? <p>In this interview, the guest opens with “I think that’s a tough question.” Read back a few lines and the question comes into focus. How do you make an ordinary moment interesting on camera? Keeping that question gives the answer a beginning.</p>
              : <p>With the exchange in place, play it back. A cutaway can show what the speaker means, but a second too early and you miss their reaction. The timeline lets you move the cutaway while watching the vertical frame.</p>}
          </ChapterIntro>
          {id === 'opus-process' ? <div className="node-feature-grid">
            {studies.map(({image, title, width, height, alt, caption}) => {
              const src = `/images/opus-${image}.png`;
              return <figure key={image}>
                <a className="node-original-link" href={src} target="_blank" rel="noreferrer">
                  <img src={src} width={width} height={height} loading="lazy" alt={alt}/>
                </a>
                <figcaption><h3>{title}</h3><p>{caption}</p></figcaption>
              </figure>;
            })}
          </div> : id === 'opus-workspace' ? <figure>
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
      </div>
      <nav className="project-index" aria-label="Project chapters">
        {chapters.map(({id, label}, index) => <a key={id} href={'#' + id} aria-label={label} aria-current={active === id ? 'location' : undefined}>
          <span className="index-rule" aria-hidden="true"/>
          <span className="index-tooltip">{label}</span>
          <span className="index-tile">{id === 'opus-motion' ? <span aria-hidden="true">▷</span> : <img src={id === 'opus-process' ? "/images/opus-enhance.png" : "/images/opus-editor.png"} alt=""/>}</span>
          <span className="index-name">0{index + 1}</span>
        </a>)}
      </nav>
    </div>
  </article>;
}
