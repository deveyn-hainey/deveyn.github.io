/* ==========================================================================
   Full-screen screenshot lightbox (images and looping MP4 videos)
   ========================================================================== */

const els = {};

/** Bind the static lightbox markup from index.html. Call once at boot. */
export function initLightbox() {
  els.root = document.getElementById('shotLightbox');
  els.img = document.getElementById('shotLightboxImg');
  els.video = document.getElementById('shotLightboxVideo');
  els.cap = document.getElementById('shotLightboxCap');
  els.close = document.getElementById('shotLightboxClose');

  if (els.root) {
    els.root.addEventListener('click', e => {
      if (e.target === els.root) closeShotLightbox();
    });
  }
  if (els.close) els.close.addEventListener('click', closeShotLightbox);
}

export function isShotLightboxOpen() {
  return !!(els.root && els.root.classList.contains('open'));
}

function resetVideo() {
  if (!els.video) return;
  els.video.pause();
  els.video.removeAttribute('src');
  els.video.style.display = 'none';
}

/**
 * @param {string} src
 * @param {string} [cap]
 * @param {'image'|'video'} [type]
 */
export function openShotLightbox(src, cap, type = 'image') {
  if (!els.root || !els.img) return;
  if (type === 'video' && els.video) {
    els.img.style.display = 'none';
    els.video.style.display = 'block';
    els.video.src = src;
    els.video.play().catch(() => {});
  } else {
    resetVideo();
    els.img.style.display = 'block';
    els.img.src = src;
    els.img.alt = cap || 'Project screenshot';
  }
  if (els.cap) els.cap.textContent = cap || '';
  els.root.classList.add('open');
  els.root.setAttribute('aria-hidden', 'false');
}

export function closeShotLightbox() {
  if (!els.root) return;
  resetVideo();
  els.root.classList.remove('open');
  els.root.setAttribute('aria-hidden', 'true');
}
