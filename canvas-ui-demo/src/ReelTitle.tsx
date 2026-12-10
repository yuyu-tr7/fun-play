import { useState } from 'react';
import './reel-title.css';

const titleObjects = ['crate', 'payments', 'swatch-fan', 'fx', 'cards', 'paper-crane', 'proof-cards'];
const titleWords = ['Digital', 'Playground.'].map((word, wordIndex) =>
  Array.from(word, (letter, index) => ({letter, id: wordIndex * 10 + index, object: titleObjects[(index + wordIndex * 3) % titleObjects.length]})),
);
const glyphs = titleWords.flat();

export function ReelTitle() {
  const [active, setActive] = useState<number | null>(null);

  function cycle(direction = 1) {
    const index = glyphs.findIndex(glyph => glyph.id === active);
    const next = index < 0 ? 0 : (index + direction + glyphs.length) % glyphs.length;
    setActive(glyphs[next].id);
  }

  return <div className="reel-headline-group">
    <h1 className="reel-overlay-title" aria-label="Digital Playground.">
      <button type="button" className="reel-title-trigger" aria-label="Explore the title’s letter effects"
        onBlur={() => setActive(null)}
        onClick={event => { if (event.detail === 0) cycle(); }}
        onKeyDown={event => {
          if (event.key === 'Escape') setActive(null);
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            cycle(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        {titleWords.map((word, index) => <span key={index}>
          {index > 0 && ' '}
          <span className="reel-title-word" onPointerLeave={event => { if (event.pointerType === 'mouse') setActive(null); }}>
            {word.map(({id, letter}) => <span key={id} className="reel-title-glyph" data-active={active === id}
              onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(id); }}
              onPointerDown={event => { if (event.pointerType !== 'mouse') setActive(active === id ? null : id); }}>
              {letter}
            </span>)}
          </span>
        </span>)}
      </button>
    </h1>
    <div className="reel-overlay-title reel-title-stickers" aria-hidden="true">
      {titleWords.map((word, index) => <span key={index}>
        {index > 0 && ' '}
        <span className="reel-title-word">
          {word.map(({id, letter, object}) => <span className="reel-title-glyph" key={id}>
            {letter}
            <img className="reel-title-sticker" src={`/images/title-objects/${object}.png`}
              alt="" draggable={false} hidden={active !== id}/>
          </span>)}
        </span>
      </span>)}
    </div>
  </div>;
}
