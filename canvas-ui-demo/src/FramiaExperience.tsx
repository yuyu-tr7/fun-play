import { useEffect, useRef, useState } from 'react';
import { ProjectHeading } from './Portfolio';
import './framia-experience.css';

const liveUrl = 'https://framia.converge.ai/plugin/?entry_source=home_header_mcp';
const setupUrl = liveUrl + '#plugin-mcp-setup';

const sections = [
  {id: 'plugin-hero', label: 'Introduction', image: '/images/collection-02-cover.png'},
  {id: 'plugin-mcp-setup', label: 'Installation', image: '/images/framia-live/install.png'},
  {id: 'plugin-tutorial', label: 'How it works', image: '/images/framia-live/tutorial.png'},
  {id: 'plugin-value', label: 'From conversation to canvas', image: '/images/framia-live/workflow.png'},
  {id: 'plugin-showcase', label: 'The result', image: '/images/framia-live/gallery.png'},
  {id: 'plugin-closing', label: 'Try Framia', image: '/images/framia-live/closing.png'},
] as const;

const steps = [
  {title: 'Install', copy: 'In the setup guide, choose Plugin, CLI or MCP and use the instructions for your AI platform.'},
  {title: 'Sign in and authorize', copy: 'Open the Framia authorization page, sign in, select your workspace and review the requested permissions.'},
  {title: 'Invoke Framia', copy: 'Return to your conversation, call Framia and describe what you want to make.'},
];

function Capture({src, alt, hero = false}: {src: string; alt: string; hero?: boolean}) {
  return <a className={'mcp-capture' + (hero ? ' mcp-hero-capture' : '')} href={src} target="_blank" rel="noreferrer">
    <img src={src} alt={alt} loading={hero ? 'eager' : 'lazy'} width={hero ? 3020 : 1440} height={hero ? 1604 : 900}/>
  </a>;
}

export function FramiaExperience() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>(sections[0].id);

  useEffect(() => {
    const panels = root.current!.querySelectorAll('[data-mcp-section]');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, {rootMargin: '-15% 0px -55% 0px'});
    panels.forEach(panel => {
      observer.observe(panel);
      if ('#' + panel.id === location.hash) panel.scrollIntoView();
    });
    return () => observer.disconnect();
  }, []);

  return <article ref={root} className="project-detail mcp-case">
    <ProjectHeading slug="asciify"/>
    <div className="project-layout">
      <aside className="project-facts">
        <div className="fact-about"><span>About</span><p>This promo page shows how to create images and videos in an AI chat, then walks readers through connecting Framia MCP.</p></div>
        <dl><div><dt>Collection</dt><dd>Creative workflows</dd></div><div><dt>Focus</dt><dd>Product introduction & setup</dd></div></dl>
        <a className="try-link" href={liveUrl} target="_blank" rel="noreferrer">Visit live site ↗</a>
      </aside>

      <div className="project-media">
        <section id="plugin-hero" data-mcp-section className="project-panel">
          <div className="panel-caption"><span>PRODUCT PROMO</span><span>FRAMIA MCP</span></div>
          <Capture src={sections[0].image} alt="Framia MCP promo page with floating creative work and AI platform icons" hero/>
          <div className="mcp-chapter-copy">
            <h2>Framia MCP for any AI</h2>
            <p>Create images and videos in the AI conversation you already use. Connect your platform, make a first result, then continue on the canvas.</p>
            <a href="#plugin-mcp-setup">See how to install ↓</a>
          </div>
        </section>

        <section id="plugin-mcp-setup" data-mcp-section className="project-panel mcp-setup">
          <div className="mcp-chapter-copy">
            <h2>Connect to your AI</h2>
            <p>Framia offers three setup methods. The guide on the live site has the platform-specific instructions.</p>
            <ul className="mcp-methods" aria-label="Installation methods"><li>Plugin</li><li>CLI</li><li>MCP</li></ul>
          </div>
          <ol className="mcp-steps">{steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol>
          <a className="mcp-setup-link" href={setupUrl} target="_blank" rel="noreferrer">Open the installation guide ↗</a>
        </section>

        <section id="plugin-tutorial" data-mcp-section className="project-panel">
          <div className="mcp-chapter-copy"><h2>How it works</h2><p>The walkthrough shows the connection in three steps, from installing Framia to asking it to create something in chat.</p></div>
          <Capture src={sections[2].image} alt="Framia walkthrough showing the sign-in and authorization step"/>
          <div className="mcp-chapter-copy mcp-after-capture"><a href={liveUrl + '#plugin-tutorial'} target="_blank" rel="noreferrer">Play the walkthrough on the live site ↗</a></div>
        </section>

        <section id="plugin-value" data-mcp-section className="project-panel">
          <div className="mcp-chapter-copy"><h2>From conversation to canvas</h2><p>In the Codex example, a description goes through the Framia plugin. The resulting images appear as connected nodes you can keep working with.</p></div>
          <Capture src={sections[3].image} alt="Codex connected to the Framia plugin and two generated images on the canvas"/>
        </section>

        <section id="plugin-showcase" data-mcp-section className="project-panel">
          <div className="mcp-chapter-copy"><h2>The result</h2><p>The gallery shows the range of visual work the conversation can lead to, from editorial images to graphic compositions.</p></div>
          <Capture src={sections[4].image} alt="Gallery of visual work including photography and graphic compositions"/>
        </section>

        <section id="plugin-closing" data-mcp-section className="project-panel">
          <Capture src={sections[5].image} alt="Closing collage from the Framia promo page"/>
          <div className="mcp-chapter-copy mcp-after-capture"><h2>Try Framia</h2><a href={setupUrl} target="_blank" rel="noreferrer">Choose your setup method ↗</a></div>
        </section>
      </div>

      <nav className="project-index" aria-label="Framia page sections">
        {sections.map((section, index) => <a key={section.id} href={'#' + section.id} aria-label={section.label} aria-current={active === section.id ? 'location' : undefined}>
          <span className="index-rule" aria-hidden="true"/>
          <span className="index-tooltip">{section.label}</span>
          <span className="index-tile">{section.id === 'plugin-mcp-setup' ? <span>↓</span> : <img src={section.image} alt="" loading="lazy"/>}</span>
          <span className="index-name">{String(index + 1).padStart(2, '0')}</span>
        </a>)}
      </nav>
    </div>
  </article>;
}
