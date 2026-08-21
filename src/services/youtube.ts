/**
 * DESIRE cannot block YouTube at the OS or browser level — iOS/Safari and every
 * modern browser sandbox prevent a web app from reaching into other tabs or apps.
 * What it CAN do is act as the deliberate, friction-adding front door: the only
 * button that opens YouTube is this one, and it only works after a withdrawal
 * has been approved against the user's earned balance.
 */
export function openYouTube(): void {
  window.open('https://www.youtube.com', '_blank', 'noopener,noreferrer');
}
