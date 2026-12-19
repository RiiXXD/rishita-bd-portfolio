import { PROFILE, SKILLS } from '../config/portfolio';
import { assetUrl } from './assets';

export function downloadProfile() {
  const link = document.createElement('a');
  let objectUrl = '';

  if (PROFILE.resumePath) {
    link.href = assetUrl(PROFILE.resumePath);
    link.download = PROFILE.resumePath.split('/').pop();
  } else {
    const content = [
      PROFILE.fullName.toUpperCase(),
      PROFILE.title,
      PROFILE.location,
      '',
      'Experience: ' + PROFILE.about.join(' '),
      'Certifications: ' + PROFILE.certifications.join(', '),
      'Skills: ' + SKILLS.flatMap((group) => group.tags).join(', '),
      'Education: ' + PROFILE.education,
    ].join('\n');
    objectUrl = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
    link.href = objectUrl;
    link.download = PROFILE.profileDownload;
  }

  document.body.appendChild(link);
  link.click();
  link.remove();
  if (objectUrl) setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
