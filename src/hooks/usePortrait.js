import { useState } from 'react';
import { PROFILE } from '../config/portfolio';
import { assetUrl } from '../utils/assets';

const STORAGE_KEY = 'rishita-portrait-preview';

// The preview never leaves the visitor's browser.
// Set PROFILE.portraitPath to permanently include your actual portrait.
export function usePortrait() {
  const [preview, setPreview] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  function setPortrait(value) {
    setPreview(value);
    try {
      if (value) localStorage.setItem(STORAGE_KEY, value);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // The preview still works during the current session.
    }
  }

  return {
    portrait: preview || assetUrl(PROFILE.portraitPath),
    hasPreview: Boolean(preview),
    setPortrait,
  };
}
