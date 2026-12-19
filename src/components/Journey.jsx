import React from 'react';
import { CHAPTERS } from '../config/portfolio';
import { AboutScene, WorkScene, ToolkitScene, ContactScene } from './Scenes';
export default function Journey(props) {
  const { journey, track, progress, index, go } = props;
  return (
    <section className="journey" ref={journey} aria-label="Horizontal portfolio chapters">
      <div className="track" ref={track}>
        <AboutScene {...props} />
        <WorkScene {...props} />
        <ToolkitScene {...props} />
        <ContactScene {...props} />
      </div>
      <div className="journey-nav">
        <div className="chapter-progress">
          <div className="progress-line">
            <i style={{ width: progress * 100 + '%' }} />
          </div>
          <div className="chapter-buttons">
            {CHAPTERS.map((c, i) => (
              <button
                className={i === Math.max(index, 0) ? 'current' : ''}
                key={c}
                onClick={() => go(i)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="direction-buttons">
          <button onClick={() => go(index - 1)} aria-label="Previous chapter">
            ←
          </button>
          <button
            onClick={() => go(Math.min(CHAPTERS.length - 1, index + 1))}
            aria-label="Next chapter"
            disabled={index === CHAPTERS.length - 1}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
