import React, { useState } from 'react';
import { PROFILE } from '../config/portfolio';
import { ArtButton } from './Artwork';
import Spark from './Spark';
export default function Hero({ hero, play, pointer, resetPointer, go, launch }) {
  const [note, setNote] = useState(false);
  return (
    <section ref={hero} data-index="-1" className="hero" id="home">
      <div className="gridpaper" />
      <div className="hero-shape back" />
      <div className="hero-shape fore" />
      <div className="code-lines" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i}>
            {
              [
                'const curiosity = true;',
                'function makeThingsWork() {',
                'return imagination + logic;',
                '// ideas in progress',
              ][i % 4]
            }
          </span>
        ))}
      </div>
      <div className="hero-copy">
        <div className="tiny-intro">
          <span className="live-dot" /> HELLO, INTERNET!
        </div>
        <h1 className="hero-title">
          <span>I'M</span>
          <span>
            {PROFILE.firstName.toUpperCase()}
            <span className="accent">!</span>
          </span>
        </h1>
        <div className="role-sticker">{PROFILE.tagline}</div>
        <p className="hero-sub">
          {PROFILE.title}
          <br />
          Based in {PROFILE.location}.
        </p>
        <div className="hero-actions">
          <button className="solid-btn" onClick={() => go(0)}>
            Enter my world <span>✳</span>
          </button>
          <button className="text-btn" onClick={() => go(1)}>
            Skip to work
          </button>
        </div>
      </div>
      <div className="hero-art" onPointerMove={pointer} onPointerLeave={resetPointer}>
        <div className="art-scribble" />
        <div className="hero-computer">
          <ArtButton
            src="computer"
            label="Open computer"
            alt="Original scribbly coral desktop computer with blue screen"
            onClick={() => launch('desktop')}
          />
          <div className="monitor-copy">
            RiRi<span>_</span>
          </div>
        </div>
        <button
          className="sticker yellow note-sticker"
          aria-expanded={note}
          onClick={() => setNote(!note)}
        >
          {note ? 'keep making things! ♡' : 'Psst… click me!'}
        </button>
        <div className="sticker lime developer-sticker">
          made
          <br />
          of ideas<span>✳</span>
        </div>
        <Spark className="hero-spark" />
        <Spark className="hero-spark-2" />
        <div className="scribble-label" aria-hidden="true">
          * mmhm midnight coder
        </div>
      </div>
      <div className="hero-footer">
        <span>Scroll down to move sideways</span>
        <div className="scroll-demo">
          <span>↓</span>
          <i />
          <span>→</span>
        </div>
        <span>PORTFOLIO / {PROFILE.year}</span>
      </div>
    </section>
  );
}
