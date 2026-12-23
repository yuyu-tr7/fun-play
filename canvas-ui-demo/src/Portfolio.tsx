import { useEffect, useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import './portfolio.css';

type Navigate = (event: MouseEvent<HTMLAnchorElement>, path: string) => void;

const projects = [
  {
    slug: 'floating-type', title: 'Node canvas', number: '01', chapter: 'Creative workflows',
    summary: 'From separate image and video tools to a canvas where each result keeps a link to its source.',
    note: 'Follow Framia from its first generation tools to the node canvas.',
    previews: [],
  },
  {
    slug: 'asciify', title: 'Framia MCP', number: '02', chapter: 'Creative workflows',
    summary: 'A landing page that shows what Framia can make and how to set it up in an existing AI conversation.',
    note: 'See how the landing page introduces Framia, then walks through setup.',
    previews: ['framia-live/closing.png', 'framia-live/workflow.png'],
  },
  {
    slug: 'particle-object', title: 'Mark', number: '03', chapter: 'Reading and recall',
    summary: 'Scan a line from a printed book, add a note, and find both in the Mark app.',
    note: 'Follow a passage from a printed book to a personal library.',
    previews: ['mark/book.png', 'mark/share.png'],
  },
  {
    slug: 'enter', title: 'Enter', number: '04', chapter: 'Editing and iteration',
    summary: 'A furniture catalogue built in conversation, with the live page and its code available in the same workspace.',
    note: 'See how a catalogue changes from its first preview to the code behind it.',
    previews: ['vibe-code.png', 'vibe-preview.png'],
  },
  {
    slug: 'opus-clip', title: 'OpusClip', number: '05', chapter: 'Editing and iteration',
    summary: 'How do you turn a long interview into a vertical clip that makes sense on its own?',
    note: 'See the transcript, captions and timeline in the video editor.',
    previews: [],
  },
] as const;

export function ChapterIntro({number, label, title, children}: {number: string; label: string; title: string; children: ReactNode}) {
 return <header className="node-chapter-intro">
  <div>
   <span className="node-kicker">{number} / {label}</span>
   <h2>{title}</h2>
  </div>
  <div className="node-chapter-copy">{children}</div>
 </header>;
}

export function ProjectHeading({slug}: {slug: typeof projects[number]['slug']}) {
  const title = useRef<HTMLElement>(null);
  const project = projects.find(item => item.slug === slug)!;

  useEffect(() => {
    const article = title.current?.closest('.project-detail');
    if (!article || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const illustrations = article.querySelectorAll<HTMLElement>(
      '.node-case-hero > .node-original-link, [data-case-chapter] > figure:first-of-type, .mcp-capture, #mark-website > .mark-full-image, .mark-screen-grid',
    );
    const running = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      for (const {isIntersecting, target} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const motion = target.animate(
          [{opacity: .82, transform: 'translateY(8px)'}, {opacity: 1, transform: 'translateY(0)'}],
          {duration: 500, easing: 'cubic-bezier(.16, 1, .3, 1)'},
        );
        running.add(motion);
        motion.onfinish = () => running.delete(motion);
      }
    }, {threshold: .06});
    illustrations.forEach(illustration => observer.observe(illustration));
    return () => {
      observer.disconnect();
      running.forEach(motion => motion.cancel());
    };
  }, [slug]);

  return <header ref={title} className={'project-title portfolio-project-title' + (project.previews.length ? '' : ' portfolio-project-title-single')}>
    <div className="portfolio-project-heading">
      <span>{project.number} / {project.chapter}</span>
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
    </div>
    {project.previews.length > 0 && <div className={'portfolio-contact-sheet portfolio-contact-sheet-' + slug} aria-hidden="true">
      {project.previews.map(image => <img key={image} alt="" src={'/images/' + image} decoding="async"/>)}
    </div>}
  </header>;
}

export function PortfolioTrail({slug, navigate}: {slug: string; navigate: Navigate}) {
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) return null;
  const previous = projects[index - 1];
  const next = projects[index + 1];
  return <nav className="portfolio-trail" aria-label="Continue through the portfolio">
    {previous ?
      <a href={'/collections/' + previous.slug} onClick={event => navigate(event, '/collections/' + previous.slug)}>
        <span>← Previous project</span><strong>{previous.title}</strong>
      </a> : <a href="/" onClick={event => navigate(event, '/')}><span>← Portfolio</span><strong>All projects</strong></a>}
    {next ?
      <a href={'/collections/' + next.slug} onClick={event => navigate(event, '/collections/' + next.slug)}>
        <span>Next project →</span><strong>{next.title}</strong><p>{next.note}</p>
      </a> : <a href="/" onClick={event => navigate(event, '/')}><span>Return to the portfolio →</span><strong>All projects</strong></a>}
  </nav>;
}
