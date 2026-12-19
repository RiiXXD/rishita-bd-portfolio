import React, { useEffect, useRef, useState } from 'react';
import { PROFILE, STORY, WORK, SKILLS } from '../config/portfolio';
import { artworkUrl, assetUrl } from '../utils/assets';

const WINDOW_NAMES = {
  desktop: 'rishita.exe',
  story: 'my_story.note',
  work: 'work_archive.disk',
  skills: 'connect_the_dots.exe',
  contact: 'a_letter_for_you',
};
export default function ExperienceDialog({
  mode,
  close,
  go,
  launch,
  download,
  portrait = assetUrl(PROFILE.portraitPath),
  initialWork = 0,
}) {
  const dialog = useRef(null);
  const [storyIndex, setStoryIndex] = useState(0);
  const [project, setProject] = useState(initialWork);
  const [skill, setSkill] = useState(0);
  const [message, setMessage] = useState(
    `Hi ${PROFILE.firstName}! I came across your portfolio and would love to connect.`,
  );
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (mode) {
      setStatus('');
      setStoryIndex(0);
      setProject(initialWork);
      setSkill(0);
      if (!dialog.current.open) dialog.current.showModal();
    } else if (dialog.current?.open) dialog.current.close();
  }, [mode, initialWork]);
  useEffect(() => {
    if (!mode) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = old;
    };
  }, [mode]);
  const navigate = (i) => {
    close();
    requestAnimationFrame(() => go(i));
  };
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus('Copied! Paste it into a LinkedIn message.');
    } catch {
      setStatus('Could not copy automatically. Select the note above to copy it.');
    }
  }
  return (
    <dialog
      className="experience"
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      aria-label={mode ? WINDOW_NAMES[mode] : 'Interactive illustration'}
    >
      {mode && (
        <div className={'experience-window mode-' + mode}>
          <header className="window-title">
            <div className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span>{WINDOW_NAMES[mode]}</span>
            <button onClick={close} className="window-close" aria-label="Close window" autoFocus>
              ×
            </button>
          </header>
          <div className="window-body">
            {mode === 'desktop' && (
              <>
                <div className="desktop-welcome">
                  <div>
                    <span className="mono-label">SYSTEM ONLINE</span>
                    <h2>
                      Hi, human<span>!</span>
                    </h2>
                    <p>Welcome to my little world. Pick an object to explore.</p>
                  </div>
                  <div className="desktop-star" aria-hidden="true">
                    ✷
                  </div>
                </div>
                <div className="desktop-grid">
                  {[
                    ['notebook', 'My story', 'story'],
                    ['floppy', 'My work', 'work'],
                    ['wires', 'My toolkit', 'skills'],
                    ['letter', 'Say hello', 'contact'],
                  ].map(([src, label, m]) => (
                    <button key={m} onClick={() => launch(m)}>
                      <img src={artworkUrl(src)} alt="" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
                <div className="desktop-bottom">
                  <button onClick={() => navigate(0)} className="solid-btn">
                    Start the scroll journey <span>✳</span>
                  </button>
                  <span>select an object to open it</span>
                </div>
              </>
            )}
            {mode === 'story' && (
              <>
                <div className="experience-heading">
                  <span className="mono-label">MY NOTEBOOK</span>
                  <h2>A story in progress.</h2>
                </div>
                <div
                  className="story-layout"
                  style={!portrait ? { gridTemplateColumns: '1fr' } : undefined}
                >
                  <div className="story-page" key={storyIndex}>
                    <span className="story-date">{STORY[storyIndex].date}</span>
                    <h3>{STORY[storyIndex].title}</h3>
                    <p>{STORY[storyIndex].body}</p>
                    <div className="story-controls">
                      <button
                        onClick={() => setStoryIndex((i) => i - 1)}
                        disabled={storyIndex === 0}
                      >
                        Previous
                      </button>
                      <span>
                        {storyIndex + 1} / {STORY.length}
                      </span>
                      <button
                        onClick={() => setStoryIndex((i) => i + 1)}
                        disabled={storyIndex === STORY.length - 1}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                  {portrait && (
                    <figure className="portrait-preview" style={{ margin: 0 }}>
                      <img src={portrait} alt={PROFILE.fullName} />
                      <figcaption className="photo-label"> Me ♡</figcaption>
                    </figure>
                  )}
                </div>
                <div className="window-footer">
                  <button className="solid-btn" onClick={() => navigate(0)}>
                    Explore About <span>✳</span>
                  </button>
                </div>
              </>
            )}
            {mode === 'work' && (
              <>
                <div className="experience-heading">
                  <span className="mono-label">WORK ARCHIVE</span>
                  <h2>Let's open the files.</h2>
                </div>
                <div className="archive-layout">
                  <div className="archive-tabs" role="group" aria-label="Choose a work area">
                    {WORK.map((p, i) => (
                      <button
                        key={p.title}
                        className={project === i ? 'selected' : ''}
                        aria-pressed={project === i}
                        onClick={() => setProject(i)}
                      >
                        <span aria-hidden="true">▣</span>
                        {p.title}
                      </button>
                    ))}
                  </div>
                  <div
                    className="archive-paper"
                    key={project}
                    style={{ background: WORK[project].color }}
                  >
                    <span className="mono-label">{WORK[project].archiveSubtitle}</span>
                    <h3>{WORK[project].title}</h3>
                    <p>{WORK[project].archiveText}</p>
                    <h4>Focus areas</h4>
                    <ul>
                      {WORK[project].focus.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    {WORK[project].link && (
                      <a
                        style={{ textDecoration: 'underline' }}
                        href={WORK[project].link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source code
                      </a>
                    )}
                    <span>
                      {' '}
                      {WORK[project].liveLink && (
                        <a
                          style={{ textDecoration: 'underline' }}
                          href={WORK[project].liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live
                        </a>
                      )}
                    </span>
                  </div>
                </div>
                <div className="window-footer">
                  <button className="solid-btn" onClick={() => navigate(1)}>
                    Back to work <span>✳</span>
                  </button>
                </div>
              </>
            )}
            {mode === 'skills' && (
              <>
                <div className="experience-heading">
                  <span className="mono-label">SKILL CONNECTIONS</span>
                  <h2>Connect the dots.</h2>
                  <p>Choose a connection to see what's in my toolkit.</p>
                </div>
                <div className="skill-network">
                  <i className="skill-connector bottom" aria-hidden="true" />
                  <div className="skill-node central">
                    {PROFILE.firstName}
                    <span>✳</span>
                  </div>
                  {SKILLS.map((s, i) => (
                    <button
                      key={s.name}
                      className={'skill-node node-' + i + (skill === i ? ' selected' : '')}
                      onClick={() => setSkill(i)}
                      aria-pressed={skill === i}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
                <div className="skill-info" key={skill}>
                  <h3>{SKILLS[skill].name}</h3>
                  <p>{SKILLS[skill].text}</p>
                  <div className="tag-list">
                    {SKILLS[skill].tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="window-footer">
                  <button className="solid-btn" onClick={() => navigate(2)}>
                    Back to toolkit <span>✳</span>
                  </button>
                </div>
              </>
            )}
            {mode === 'contact' && (
              <>
                <div className="experience-heading">
                  <span className="mono-label">YOU'VE GOT MAIL!</span>
                  <h2>Hi there ♡</h2>
                </div>
                <div className="letter-paper">
                  <p>
                    Thanks for visiting my little corner of the web. I'd love to connect and talk
                    about building something good.
                  </p>
                  <p className="letter-sign">— {PROFILE.firstName}</p>
                </div>
                <label className="draft-label" htmlFor="greeting-draft">
                  Write a note to send on LinkedIn
                </label>
                <textarea
                  id="greeting-draft"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                />
                <div className="letter-actions">
                  <button className="outline-btn" onClick={copyDraft} disabled={!message.trim()}>
                    Copy note
                  </button>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="solid-btn"
                  >
                    Find me on LinkedIn <span>✳</span>
                  </a>
                  <button className="text-btn" onClick={download}>
                    Download profile
                  </button>
                </div>
                {status && (
                  <p role="status" className="copy-status">
                    {status}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
