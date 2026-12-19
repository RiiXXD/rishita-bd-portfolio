import React from 'react';
import { PROFILE } from '../config/portfolio';
import { artworkUrl } from '../utils/assets';
export function ArtButton({ src, label, alt, onClick, className = '' }) {
  return (
    <button className={'art-hit ' + className} onClick={onClick} aria-label={label} type="button">
      <img className="art" src={artworkUrl(src)} alt={alt || ''} draggable="false" />
      <span className="art-hint">
        <span aria-hidden="true">✳</span>
        {label}
      </span>
    </button>
  );
}
export function PortraitCollage({ src, onClick }) {
  return (
    <button className="portrait-collage" onClick={onClick} aria-label="Open my story">
      <span className="portrait-bg-name" aria-hidden="true">
        {PROFILE.firstName.toUpperCase()}
        <br />
        {PROFILE.fullName.split(' ').slice(1).join(' ').toUpperCase()}
      </span>
      <span className="portrait-paper" aria-hidden="true" />
      <img src={src} alt={PROFILE.fullName} className="portrait-image" />
      <span className="portrait-note">Hi! I'm your guide.</span>
      <span className="portrait-star" aria-hidden="true">
        ✸
      </span>
      <span className="portrait-caption">get to know me ✳</span>
    </button>
  );
}
