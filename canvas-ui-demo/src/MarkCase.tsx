import { ProjectHeading } from './Portfolio';
import { useEffect, useState } from 'react';
import './mark-case.css';
const chapters=[
 {id:'quotes',label:'Scans',title:'Find the line you scanned',text:'After syncing, the passage appears in the app alongside its book cover and title. Swipe through recent scans or open a quote to share it.',screens:[['quotes','Recent scans'],['share','Share a quote']]},
 {id:'notes',label:'Notes',title:'Remember why it mattered',text:'Add a thought while the passage is fresh. The note keeps your comment next to the original words, with color and topic labels to help you find it later.',screens:[['library','Notes library'],['create','Write a note'],['note','Passage and comment']]},
 {id:'reading',label:'Books',title:'Return to the book',text:'The home screen pairs recent scans with the books you’re reading. Open a book to see its notes and reading activity, then return to the text.',screens:[['home','Reading home'],['book','Book overview'],['reading','Book details']]},
 {id:'revisit',label:'History',title:'Look back by date',text:'If you remember when you read something, start with the calendar. The reading summary brings a passage back into view, while the profile shows your bookshelf.',screens:[['summary','Reading summary'],['calendar','Reading calendar'],['profile','Bookshelf']]},
];
export function MarkCase(){
 const [active,setActive]=useState('mark-website');
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id)},{rootMargin:'-10% 0px -55% 0px'});document.querySelectorAll('[data-mark-section]').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
 const links=[{id:'website',label:'Scanner',image:'/images/mark-website.png'},...chapters.map(c=>({id:c.id,label:c.label,image:`/images/mark/${c.screens[0][0]}.png`}))];
 return <article className="project-detail mark-case"><ProjectHeading slug="particle-object"/><div className="project-layout">
 <aside className="project-facts"><div className="fact-about"><span>About</span><p>Picking up a phone to photograph a page can interrupt reading. Mark lets readers capture a line now and organize it later.</p></div><dl><div><dt>Hardware</dt><dd>Bookmark scanner</dd></div><div><dt>Software</dt><dd>Mobile app</dd></div></dl><a className="try-link" href="https://www.thinkwithmark.com/" target="_blank" rel="noreferrer">Visit Mark ↗</a></aside>
 <div className="project-media"><section id="mark-website" data-mark-section className="project-panel"><div className="panel-caption"><span>01 / SCANNER</span><span>HARDWARE</span></div>
 <div className="mark-chapter-heading"><h2>Scan a line on paper</h2><p>Slide the edge of the bookmark along a line of print. Mark captures the text without needing your phone nearby. If you’re offline, you can sync your scans to the app later.</p></div><a className="mark-full-image" href="/images/mark-website.png" target="_blank" rel="noreferrer"><img src="/images/mark-website.png" alt="Mark website showing the bookmark scanning a physical book"/></a></section>
 {chapters.map((c,i)=><section key={c.id} id={`mark-${c.id}`} data-mark-section className="project-panel"><div className="panel-caption"><span>{String(i+2).padStart(2,'0')} / {c.label.toUpperCase()}</span><span>MOBILE APP</span></div><div className="mark-chapter-heading"><h2>{c.title}</h2><p>{c.text}</p></div><div className={`mark-screen-grid mark-screen-count-${c.screens.length}`}>{c.screens.map(([image,label],screenIndex)=><figure key={image}><a className="mark-full-image mark-screen" href={`/images/mark/${image}.png`} target="_blank" rel="noreferrer" aria-label={`View ${label.toLowerCase()} at full size`}><img loading="lazy" src={`/images/mark/${image}.png`} alt={`Mark app — ${label.toLowerCase()}`}/></a><figcaption><span>0{screenIndex+1}</span>{label}</figcaption></figure>)}</div></section>)}
 </div>
 <nav className="project-index" aria-label="Mark sections">{links.map((link,i)=><a key={link.id} href={`#mark-${link.id}`} aria-label={link.label} aria-current={active===`mark-${link.id}`?'location':undefined}><span className="index-rule"/><span className="index-tooltip">{link.label}</span><span className="index-tile"><img src={link.image} alt=""/></span><span className="index-name">{String(i+1).padStart(2,'0')}</span></a>)}</nav>
 </div></article>
}
