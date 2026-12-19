import { ARTWORK } from '../config/portfolio';

// Public assets stay easy to swap, even on a subfolder deployment.
export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '');
}

export function artworkUrl(key) {
  return assetUrl(ARTWORK[key]);
}
