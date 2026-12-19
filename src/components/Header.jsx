import React from 'react';
import { CHAPTERS, PROFILE } from '../config/portfolio';
export default function Header({ index, play, toggleMotion, menu, setMenu, go }) {
  return (
    <header className="topbar">
      <button className="brand" onClick={() => go(-1)} aria-label="Home">
        {PROFILE.firstName.toLowerCase()}
        <span>!</span>
      </button>
      <nav className={menu ? 'menu open' : 'menu'} aria-label="Portfolio navigation">
        {CHAPTERS.map((c, i) => (
          <button key={c} onClick={() => go(i)} className={index === i ? 'active' : ''}>
            {c}
          </button>
        ))}
      </nav>
      <div className="top-controls">
        <button
          className="motion"
          aria-pressed={!play}
          onClick={toggleMotion}
          title={play ? 'Pause motion' : 'Enable motion'}
        >
          {play ? 'Ⅱ' : '▶'}
          <span>{play ? 'Motion on' : 'Motion off'}</span>
        </button>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-expanded={menu}>
          {menu ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
