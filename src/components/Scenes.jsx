import React from 'react';
import { PROFILE, WORK, SKILLS } from '../config/portfolio';
import { ArtButton, PortraitCollage } from './Artwork';
import Spark from './Spark';
export function AboutScene({ play, index, go, launch, portrait }) {
  return (
    <article className="scene about" id="chapter-0" data-index="0" inert={play && index !== 0}>
      <div className="scene-pattern" />
      <div className="parallax-back giant-text" aria-hidden="true">
        HEY!
      </div>
      <div className="scene-content">
        <div className="chapter-kicker">
          <Spark /> A LITTLE ABOUT ME
        </div>
        <h2>
          Code.
          <br />
          <span className="ink-highlight">Curiosity.</span>
          <br />
          Repeat.
        </h2>
        {PROFILE.about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
        <div className="mini-stats">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <div className="scene-action">
          <button onClick={() => go(1)} className="solid-btn">
            See my work <span>✳</span>
          </button>
          <button className="text-btn art-alternative" onClick={() => launch('story')}>
            Open my story
          </button>
        </div>
      </div>
      <div className={'scene-art about-art ' + (portrait ? 'has-portrait' : '')}>
        <div className="parallax-art">
          {portrait ? (
            <PortraitCollage src={portrait} onClick={() => launch('story')} />
          ) : (
            <ArtButton
              src="notebook"
              label="Open notebook"
              alt="Hand-drawn spiral notebook of ideas"
              onClick={() => launch('story')}
            />
          )}
        </div>
        {portrait && (
          <ArtButton
            className="mini-notebook"
            src="notebook"
            label="Open notebook"
            onClick={() => launch('story')}
          />
        )}
        <div className="parallax-fore doodle-card">
          BCA
          <br />
          <span>+</span>
          <br />
          Full-stack dev
        </div>
        <Spark className="floating-spark" />
      </div>
    </article>
  );
}

export function WorkScene({ play, index, launch, workIndex, setWorkIndex }) {
  const w = WORK[workIndex];
  return (
    <article className="scene work" id="chapter-1" data-index="1" inert={play && index !== 1}>
      <div className="scene-pattern" />
      <div className="parallax-back giant-text" aria-hidden="true">
        WORK
      </div>
      <div className="scene-content work-content">
        <div className="chapter-kicker">
          <Spark /> THINGS I BUILD
        </div>
        <h2>
          Good ideas.
          <br />
          <span className="ink-highlight">Better code.</span>
        </h2>
        <div className="work-tabs" role="group" aria-label="Explore work areas">
          {WORK.map((p, i) => (
            <button
              key={p.title}
              className={workIndex === i ? 'chosen' : ''}
              onClick={() => setWorkIndex(i)}
              aria-pressed={workIndex === i}
            >
              {p.title}
            </button>
          ))}
        </div>
        <div className="work-paper" key={w.title} style={{ '--paper-color': w.color }}>
          <div className="project-label">{w.subtitle}</div>
          <h3>{w.title}</h3>
          <p>{w.text}</p>
          <div className="tag-list">
            {w.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <button className="text-btn art-alternative" onClick={() => launch('work')}>
            Open work archive
          </button>
        </div>
      </div>
      <div className="scene-art">
        <div className="parallax-art">
          <ArtButton
            src="floppy"
            label="Open work archive"
            alt="Doodled purple and pink floppy disk"
            onClick={() => launch('work')}
          />
        </div>
        <div className="parallax-fore sticker project-sticker">
          build
          <br />
          test
          <br />
          repeat!
        </div>
        <Spark className="floating-spark" />
      </div>
    </article>
  );
}

export function ToolkitScene({ play, index, launch }) {
  return (
    <article className="scene toolkit" id="chapter-2" data-index="2" inert={play && index !== 2}>
      <div className="scene-pattern" />
      <div className="parallax-back giant-text" aria-hidden="true">
        TOOLS
      </div>
      <div className="scene-content tools-content">
        <div className="chapter-kicker">
          <Spark /> WHAT'S IN MY TOOLKIT?
        </div>
        <h2>
          My little
          <br />
          <span className="ink-highlight">toolbox.</span>
        </h2>
        <div className="tool-groups">
          {SKILLS.map(({ group, tags }) => (
            <div className="tool-group" key={group}>
              <h3>{group}</h3>
              <div className="tag-list">
                {tags.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="certs">
          {PROFILE.certifications.map((cert) => (
            <span key={cert}>✓ {cert}</span>
          ))}
        </div>
        <button className="text-btn art-alternative" onClick={() => launch('skills')}>
          Explore connections
        </button>
      </div>
      <div className="scene-art">
        <div className="parallax-art">
          <ArtButton
            src="wires"
            label="Explore skill connections"
            alt="Playfully hand-drawn tangle of cables"
            onClick={() => launch('skills')}
          />
        </div>
        <div className="parallax-fore sticker wire-sticker">
          let's connect
          <br />
          the dots!
        </div>
        <Spark className="floating-spark" />
      </div>
    </article>
  );
}

export function ContactScene({ play, index, go, launch, download, copied }) {
  return (
    <article className="scene contact" id="chapter-3" data-index="3" inert={play && index !== 3}>
      <div className="scene-pattern" />
      <div className="parallax-back giant-text" aria-hidden="true">
        HI!
      </div>
      <div className="scene-content contact-content">
        <div className="chapter-kicker">
          <Spark /> SAY HELLO
        </div>
        <h2>
          Let's make
          <br />
          <span className="ink-highlight">something</span>
          <br />
          cool!
        </h2>
        <p>{PROFILE.contactIntro}</p>
        <div className="contact-actions">
          <a className="solid-btn" href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
            Find me on LinkedIn <span>✳</span>
          </a>
          <button className="outline-btn" onClick={download}>
            Download profile
          </button>
        </div>
        {copied && (
          <p className="downloaded" role="status">
            Profile download started.
          </p>
        )}
        <div className="scene-action">
          <button className="text-btn back-home" onClick={() => go(-1)}>
            Back to the beginning
          </button>
          <button className="text-btn art-alternative" onClick={() => launch('contact')}>
            Open the letter
          </button>
        </div>
      </div>
      <div className="scene-art">
        <div className="parallax-art">
          <ArtButton
            src="letter"
            label="Open the letter"
            alt="Hand-drawn yellow envelope with pink heart"
            onClick={() => launch('contact')}
          />
        </div>
        <div className="parallax-fore sticker letter-sticker">
          from
          <br />
          {PROFILE.firstName} ♡
        </div>
        <Spark className="floating-spark" />
      </div>
    </article>
  );
}
