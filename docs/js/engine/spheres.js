/* ==========================================================================
   Smiling halftone spheres: shared by the Fidget playground, hero friends,
   rail friends, the 3D Skills orbit and skill snippet cards
   ========================================================================== */

export const SPHERE_SPECS = [
  { id: 'coral',   c1: '#ff7043', c2: '#e11d48', dot: '#7f1d1d', face: 'happy',  size: 214 },
  { id: 'cobalt',  c1: '#22d3ee', c2: '#1d4ed8', dot: '#1e1b4b', face: 'sleepy', size: 196 },
  { id: 'mango',   c1: '#fde047', c2: '#ea580c', dot: '#7c2d12', face: 'curious',size: 210 },
  { id: 'violet',  c1: '#f0abfc', c2: '#6d28d9', dot: '#3b0764', face: 'chill',  size: 184 },
  { id: 'emerald', c1: '#86efac', c2: '#0f766e', dot: '#064e3b', face: 'wink',   size: 176 }
];

export function createSphereSVG(spec, prefix = 'main') {
  const pid = `ht-${prefix}-${spec.id}`;
  const pid2 = `ht2-${prefix}-${spec.id}`;
  const gid = `gr-${prefix}-${spec.id}`;
  const cid = `cl-${prefix}-${spec.id}`;
  let normalFace = '';

  if (spec.face === 'happy') {
    normalFace = `
      <ellipse cx="76" cy="94" rx="7.5" ry="11" transform="rotate(-10 76 94)" fill="#18181b"/>
      <ellipse cx="122" cy="88" rx="7.5" ry="11" transform="rotate(-10 122 88)" fill="#18181b"/>
      <path d="M88 111 Q103 127 118 109" stroke="#18181b" stroke-width="6.5" stroke-linecap="round" fill="none"/>
    `;
  } else if (spec.face === 'sleepy') {
    normalFace = `
      <path d="M64 96 Q78 86 92 96" stroke="#18181b" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <path d="M110 94 Q124 84 138 94" stroke="#18181b" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <path d="M89 112 Q102 125 115 112" stroke="#18181b" stroke-width="6.2" stroke-linecap="round" fill="none"/>
    `;
  } else if (spec.face === 'curious') {
    normalFace = `
      <ellipse cx="78" cy="96" rx="8" ry="11" transform="rotate(-12 78 96)" fill="#18181b"/>
      <ellipse cx="122" cy="90" rx="8" ry="11" transform="rotate(-12 122 90)" fill="#18181b"/>
      <path d="M88 112 Q102 126 118 110" stroke="#18181b" stroke-width="6.5" stroke-linecap="round" fill="none"/>
    `;
  } else if (spec.face === 'chill') {
    normalFace = `
      <ellipse cx="78" cy="93" rx="7" ry="9.5" fill="#18181b"/>
      <ellipse cx="122" cy="93" rx="7" ry="9.5" fill="#18181b"/>
      <path d="M87 112 Q100 124 113 112" stroke="#18181b" stroke-width="6" stroke-linecap="round" fill="none"/>
    `;
  } else {
    normalFace = `
      <ellipse cx="78" cy="94" rx="7.5" ry="10.5" fill="#18181b"/>
      <path d="M112 94 Q124 85 135 94" stroke="#18181b" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M89 114 Q102 126 116 112" stroke="#18181b" stroke-width="6" stroke-linecap="round" fill="none"/>
    `;
  }

  const gaspFace = `
    <circle cx="77" cy="91" r="9" fill="#18181b"/>
    <circle cx="80" cy="88" r="2.8" fill="#ffffff"/>
    <circle cx="123" cy="89" r="9" fill="#18181b"/>
    <circle cx="126" cy="86" r="2.8" fill="#ffffff"/>
    <path d="M84 111 Q101 132 118 111 Z" fill="#18181b"/>
  `;

  return `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${gid}" x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stop-color="${spec.c1}"/>
          <stop offset="100%" stop-color="${spec.c2}"/>
        </linearGradient>
        <pattern id="${pid}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
          <circle cx="3.5" cy="3.5" r="2.25" fill="${spec.dot}" fill-opacity="0.28"/>
        </pattern>
        <pattern id="${pid2}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
          <circle cx="3.5" cy="3.5" r="1.35" fill="#ffffff" fill-opacity="0.2"/>
        </pattern>
        <clipPath id="${cid}">
          <circle cx="100" cy="100" r="98"/>
        </clipPath>
      </defs>
      <g clip-path="url(#${cid})">
        <circle cx="100" cy="100" r="98" fill="url(#${gid})"/>
        <rect width="200" height="200" fill="url(#${pid})"/>
        <rect width="200" height="200" fill="url(#${pid2})"/>
        <circle cx="58" cy="52" r="70" fill="#ffffff" fill-opacity="0.14"/>
      </g>
      <g class="sphere-face">
        <g class="face-normal">${normalFace}</g>
        <g class="face-gasp">${gaspFace}</g>
      </g>
    </svg>
  `;
}
