/**
 * ShubhAarambh — script.js
 * Editorial Luxury Wedding Invitation Suite
 */

'use strict';

const CONFIG = {
  weddingDate: new Date('2027-02-15T07:00:00+05:30'),
  shareUrl: window.location.href,
  whatsAppMessage: "You're invited to the wedding of Priya & Arjun on 15 February 2027 in Jaipur. View the invitation: "
};

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initScrollReveal();
  initCountdown();
  initGallery();
  initRSVP();
  initShare();
  initBackToTop();
});

/* ──────────────────────────────────────
   1. LOADER & COVER REVEAL
────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) {
    triggerCoverReveals();
    return;
  }

  const finish = () => {
    setTimeout(() => {
      loader.classList.add('done');
      setTimeout(() => {
        loader.style.display = 'none';
        triggerCoverReveals();
      }, 600);
    }, 950);
  };

  if (document.readyState === 'complete') {
    finish();
  } else {
    window.addEventListener('load', finish, { once: true });
  }
}

function triggerCoverReveals() {
  const coverReveals = document.querySelectorAll(
    '.cover .reveal, .cover .reveal-delay-1, .cover .reveal-delay-2, .cover .reveal-delay-3'
  );
  coverReveals.forEach(el => el.classList.add('in-view'));
}

/* ──────────────────────────────────────
   2. SCROLL REVEAL
────────────────────────────────────── */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.reveal:not(.cover .reveal), .reveal-up, .reveal-left, .reveal-right'
  );

  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────
   3. COUNTDOWN TIMER
────────────────────────────────────── */
function initCountdown() {
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minsEl = document.getElementById('cdMinutes');
  const secsEl = document.getElementById('cdSeconds');
  const timerEl = document.getElementById('countdownTimer');
  const celebEl = document.getElementById('countdownCelebration');

  if (!daysEl) return;

  const pad = n => String(n).padStart(2, '0');

  function update() {
    const now = new Date();
    const diff = CONFIG.weddingDate - now;

    if (diff <= 0) {
      if (timerEl) timerEl.classList.add('hidden');
      if (celebEl) celebEl.classList.remove('hidden');
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  update();
  setInterval(update, 1000);
}

/* ──────────────────────────────────────
   4. GALLERY LIGHTBOX
────────────────────────────────────── */
function initGallery() {
  const items = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const body = document.getElementById('lightboxBody');
  const counter = document.getElementById('lightboxCounter');

  if (!items.length || !lightbox || !body) return;

  const total = items.length;
  let current = 0;

  const photos = Array.from(items).map((item, i) => {
    const img = item.querySelector('img');
    const ph = item.querySelector('.gallery-ph span');
    return {
      src: img ? img.src : null,
      alt: item.getAttribute('aria-label') || `Photo ${i + 1}`,
      label: ph ? ph.textContent : `0${i + 1}`
    };
  });

  function open(index) {
    current = index;
    render();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
    if (items[current]) items[current].focus();
  }

  function goTo(index) {
    current = (index + total) % total;
    render();
  }

  function render() {
    const photo = photos[current];
    body.innerHTML = '';

    if (photo.src) {
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt;
      body.appendChild(img);
    } else {
      const div = document.createElement('div');
      div.className = 'gallery-ph';
      div.style.cssText = 'width:min(70vw, 600px);height:min(60vh, 450px);font-size:2.5rem;';
      div.innerHTML = `<span>${photo.label}</span>`;
      body.appendChild(div);
    }

    if (counter) counter.textContent = `${current + 1} / ${total}`;
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => open(i));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(i);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
  }, { passive: true });
}

/* ──────────────────────────────────────
   5. RSVP FORM
────────────────────────────────────── */
function initRSVP() {
  const form = document.getElementById('rsvpForm');
  const success = document.getElementById('rsvpSuccess');
  const submitBtn = document.getElementById('rsvpSubmit');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('guestName');
    const countSelect = document.getElementById('guestCount');
    const attendingRadio = form.querySelector('input[name="attending"]:checked');

    if (!nameInput.value.trim()) {
      nameInput.focus();
      nameInput.style.borderColor = '#a94442';
      return;
    }
    if (!countSelect.value) {
      countSelect.focus();
      countSelect.style.borderColor = '#a94442';
      return;
    }
    if (!attendingRadio) {
      showToast('Please select whether you will be attending.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Confirming…';

    await new Promise(r => setTimeout(r, 900));

    form.classList.add('hidden');
    if (success) success.classList.remove('hidden');
  });
}

/* ──────────────────────────────────────
   6. SHARE & TOAST
────────────────────────────────────── */
function initShare() {
  const waBtn = document.getElementById('shareWA');
  const copyBtn = document.getElementById('copyLink');

  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const msg = encodeURIComponent(CONFIG.whatsAppMessage + CONFIG.shareUrl);
      window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener');
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.shareUrl);
        showToast('Invitation link copied to clipboard');
      } catch {
        const inp = document.createElement('input');
        inp.value = CONFIG.shareUrl;
        document.body.appendChild(inp);
        inp.select();
        document.execCommand('copy');
        document.body.removeChild(inp);
        showToast('Invitation link copied to clipboard');
      }
    });
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}

/* ──────────────────────────────────────
   7. BACK TO TOP
────────────────────────────────────── */
function initBackToTop() {
  const btt = document.getElementById('btt');
  if (!btt) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btt.classList.add('visible');
    } else {
      btt.classList.remove('visible');
    }
  }, { passive: true });

  btt.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
