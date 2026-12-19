/* ==========================================================================
   Mountreach Solutions — Partners & Collaborations Dual-Row Marquee
   Easy-to-update data arrays for Tech Companies & Educational Institutions.
   All unconfirmed organizations are marked as "Proposed collaborations".
   ========================================================================== */

(() => {
  'use strict';

  const section = document.querySelector('#mr-partners');
  const techTrack = document.querySelector('#mpTechTrack');
  const eduTrack = document.querySelector('#mpEduTrack');
  const toggleBtn = document.querySelector('#mpPartnersToggle');

  if (!section || !techTrack || !eduTrack) return;

  const TECH_PARTNERS = [
    { name: 'PayPal', logo: 'assets/images/partners/tech/paypal.svg', status: 'proposed' },
    { name: 'Razorpay', logo: 'assets/images/partners/tech/razorpay.svg', status: 'proposed' },
    { name: 'Stripe', logo: 'assets/images/partners/tech/stripe.svg', status: 'proposed' },
    { name: 'PhonePe', logo: 'assets/images/partners/tech/phonepe.svg', status: 'proposed' },
    { name: 'Zepto', logo: 'assets/images/partners/tech/zepto.svg', status: 'proposed' },
    { name: 'CRED', logo: 'assets/images/partners/tech/cred.png', status: 'proposed', dark: true },
    { name: 'Groww', logo: 'assets/images/partners/tech/groww.png', status: 'proposed' },
    { name: 'Meesho', logo: 'assets/images/partners/tech/meesho.png', status: 'proposed' },
    { name: 'Postman', logo: 'assets/images/partners/tech/postman.svg', status: 'proposed' },
    { name: 'BrowserStack', logo: 'assets/images/partners/tech/browserstack.svg', status: 'proposed' },
    { name: 'Freshworks', logo: '', status: 'proposed' },
    { name: 'Zoho', logo: 'assets/images/partners/tech/zoho.svg', status: 'proposed' }
  ];

  const EDU_PARTNERS = [
    {
      name: 'Government Polytechnic Murtizapur',
      short: 'Govt. Polytechnic Murtizapur',
      logo: 'assets/images/partners/education/gpmzr.jpg',
      status: 'confirmed',
      href: 'https://www.gpmzr.ac.in/wp-content/uploads/2026/03/Mandatory-Disclosures_GPMZR-2025-26-up.pdf#page=13'
    },
    { name: 'Sandip University', short: 'Sandip University', logo: 'assets/images/partners/education/sandip-university.png', status: 'proposed', wide: true },
    { name: 'Sandip Foundation', short: 'Sandip Foundation', logo: '', status: 'proposed' },
    { name: 'YCCE Nagpur', short: 'YCCE Nagpur', logo: 'assets/images/partners/education/ycce.jpg', status: 'proposed', wide: true, dark: true },
    { name: 'G. H. Raisoni College of Engineering', short: 'G. H. Raisoni College', logo: 'assets/images/partners/education/ghrce.webp', status: 'proposed', wide: true },
    { name: 'Government College of Engineering Amravati', short: 'GCOE Amravati', logo: 'assets/images/partners/education/gcoea.png', status: 'proposed', dark: true },
    { name: 'Prof. Ram Meghe Institute of Technology & Research', short: 'Prof. Ram Meghe Institute (PRMIT&R)', logo: '', status: 'proposed' },
    { name: 'P. R. Pote Patil College of Engineering', short: 'P. R. Pote Patil College', logo: 'assets/images/partners/education/prpote.jpg', status: 'proposed' },
    { name: 'K. K. Wagh Institute of Engineering Education & Research', short: 'K. K. Wagh Institute', logo: 'assets/images/partners/education/kkwagh.png', status: 'proposed', wide: true },
    { name: 'MET Bhujbal Knowledge City', short: 'MET Bhujbal Knowledge City', logo: 'assets/images/partners/education/met.png', status: 'proposed', wide: true },
    { name: 'Sipna College of Engineering & Technology', short: 'Sipna College of Engineering', logo: '', status: 'proposed' },
    { name: 'Shri Sant Gajanan Maharaj College of Engineering', short: 'SSGMCE Shegaon', logo: 'assets/images/partners/education/ssgmce.svg', status: 'proposed' }
  ];

  function createCard(item, isEdu, isClone) {
    const isLink = Boolean(item.href);
    const el = document.createElement(isLink ? 'a' : 'div');
    const classes = ['mp-p-card'];
    if (item.dark) classes.push('is-dark-logo');
    if (item.status === 'confirmed') classes.push('is-confirmed');
    el.className = classes.join(' ');
    el.setAttribute('data-tooltip', item.name);

    if (isLink) {
      el.href = item.href;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
      el.setAttribute('aria-label', `${item.name} — Confirmed Academic MoU (opens PDF)`);
    } else if (!isClone) {
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', `${item.name} (${item.status === 'confirmed' ? 'Academic MoU' : 'Proposed collaboration'})`);
    }

    if (isClone) {
      el.setAttribute('tabindex', '-1');
    }

    if (item.status === 'confirmed') {
      const badge = document.createElement('span');
      badge.className = 'mp-p-mou-dot';
      badge.textContent = 'MoU';
      el.append(badge);
    }

    if (item.logo) {
      const img = document.createElement('img');
      img.src = item.logo;
      img.alt = isClone ? '' : item.name;
      img.loading = 'lazy';
      img.decoding = 'async';

      if (isEdu && !item.wide) {
        const wrap = document.createElement('div');
        wrap.className = 'mp-p-emblem-wrap';
        const label = document.createElement('span');
        label.textContent = item.short || item.name;
        wrap.append(img, label);
        el.append(wrap);
      } else {
        if (item.wide) el.classList.add('is-wide-logo');
        el.append(img);
      }
    } else {
      const text = document.createElement('span');
      text.className = isEdu ? 'mp-p-text' : 'mp-p-text is-brand';
      text.textContent = item.short || item.name;
      el.append(text);
    }

    return el;
  }

  function populateTrack(track, items, isEdu) {
    const primary = document.createElement('div');
    primary.className = 'mp-p-set';
    items.forEach((item) => primary.append(createCard(item, isEdu, false)));

    const clone = document.createElement('div');
    clone.className = 'mp-p-set';
    clone.setAttribute('aria-hidden', 'true');
    items.forEach((item) => clone.append(createCard(item, isEdu, true)));

    track.append(primary, clone);
  }

  populateTrack(techTrack, TECH_PARTNERS, false);
  populateTrack(eduTrack, EDU_PARTNERS, true);

  // Pause / Play control respecting prefers-reduced-motion
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let isPaused = reduceMotion.matches;

  const PAUSE_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
  const PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>';

  function syncPauseUI() {
    section.classList.toggle('is-paused', isPaused);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isPaused));
      toggleBtn.setAttribute('aria-label', isPaused ? 'Play partner logos marquee' : 'Pause partner logos marquee');
      toggleBtn.innerHTML = `${isPaused ? PLAY_ICON : PAUSE_ICON}<span>${isPaused ? 'Play' : 'Pause'}</span>`;
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      syncPauseUI();
    });
  }

  reduceMotion.addEventListener('change', () => {
    isPaused = reduceMotion.matches;
    syncPauseUI();
  });

  syncPauseUI();
})();
