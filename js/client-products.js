/* ==========================================================================
   Mountreach Solutions — Client Products Section Logic
   Data-driven cards, cursor-following glow, scroll reveal, and details modal.
   Sample/demonstration data — replace with verified client projects when ready.
   ========================================================================== */

(() => {
  'use strict';

  const section = document.querySelector('#mr-products');
  const grid = document.querySelector('#mpGrid');
  const modal = document.querySelector('#mpModal');
  if (!section || !grid || !modal) return;

  const CLIENT_PRODUCTS = [
    {
      client: 'Rohan Patil',
      nameLead: 'Stride',
      nameAccent: 'Cart',
      category: 'E-Commerce Website',
      image: 'assets/images/client-products/web.webp',
      accent: '#ffac62',
      featured: false,
      description: 'A high-speed retail storefront where shoppers can compare colourways, check real-time size availability and complete checkout seamlessly without leaving the product experience.',
      features: [
        'Instant colour & size switcher',
        'Smart cart drawer & promo engine',
        'Integrated online payment gateway',
        'Mobile-first performance optimization'
      ]
    },
    {
      client: 'Priya Nair',
      nameLead: 'Fresh',
      nameAccent: 'Bite',
      category: 'Food Delivery Application',
      image: 'assets/images/client-products/mobile.webp',
      accent: '#ffaa44',
      featured: true,
      description: 'An intuitive food ordering mobile application letting customers browse local menus, customise ingredients and track every order live from the kitchen to their doorstep.',
      features: [
        'Live order & courier tracking',
        'Custom meal & add-on builder',
        'One-tap reorder & saved addresses',
        'Push alerts for status updates'
      ]
    },
    {
      client: 'Aditya Joshi',
      nameLead: 'Query',
      nameAccent: 'Mind',
      category: 'Artificial Intelligence Assistant',
      image: 'assets/images/client-products/ai.webp',
      accent: '#c69afa',
      featured: false,
      description: 'A human-in-the-loop AI knowledge assistant that answers internal policy and customer questions with verified source passages displayed right beside every suggested reply.',
      features: [
        'Cited source passage verification',
        'Role-aware document search',
        'Fast natural-language Q&A',
        'Human review & feedback loop'
      ]
    },
    {
      client: 'Sneha Deshmukh',
      nameLead: 'Trend',
      nameAccent: 'Lens',
      category: 'Data Science and Analytics',
      image: 'assets/images/client-products/data.webp',
      accent: '#58dbff',
      featured: false,
      description: 'An interactive analytics workspace turning scattered regional sales reports into clear visual dashboards, anomaly alerts and actionable demand forecasts.',
      features: [
        'Regional revenue & trend charts',
        'Automated anomaly detection',
        'Drill-down product performance',
        'Scheduled CSV & PDF exports'
      ]
    },
    {
      client: 'Kunal Shah',
      nameLead: 'Print',
      nameAccent: 'Forge',
      category: '3D Printing Platform',
      image: 'assets/images/client-products/print.webp',
      accent: '#6fe5cb',
      featured: false,
      description: 'A streamlined 3D manufacturing portal enabling customers to upload CAD models, pick engineering materials and preview estimated print times before requesting a quote.',
      features: [
        'Browser-based model upload',
        'Material & finish selector',
        'Automated print-time estimator',
        'Direct quote & order approval'
      ]
    },
    {
      client: 'Isha Rao',
      nameLead: 'Stock',
      nameAccent: 'Flow',
      category: 'Enterprise ERP Software',
      image: 'assets/images/client-products/erp.webp',
      accent: '#ff9d93',
      featured: false,
      description: 'A unified inventory and ERP platform connecting stock intake, order reservations, invoicing and multi-warehouse dispatches inside a single real-time dashboard.',
      features: [
        'Multi-warehouse stock sync',
        'Automated order reservations',
        'Dispatch & invoice tracking',
        'Role-based approval workflows'
      ]
    }
  ];

  const modalClose = modal.querySelector('.mp-modal-close');
  const modalImg = modal.querySelector('#mpModalImg');
  const modalClient = modal.querySelector('#mpModalClient');
  const modalCategory = modal.querySelector('#mpModalCategory');
  const modalTitle = modal.querySelector('#mpModalTitle');
  const modalDesc = modal.querySelector('#mpModalDesc');
  const modalFeatures = modal.querySelector('#mpModalFeatures');
  const modalCta = modal.querySelector('#mpModalCta');

  function openProductModal(product) {
    modal.style.setProperty('--mp-accent', product.accent);
    modalImg.src = product.image;
    modalImg.alt = `${product.nameLead}${product.nameAccent} preview`;
    modalClient.textContent = `Sample Client · ${product.client}`;
    modalCategory.textContent = product.category;
    modalTitle.innerHTML = `${product.nameLead}<b>${product.nameAccent}</b>`;
    modalDesc.textContent = product.description;
    modalFeatures.innerHTML = product.features.map((f) => `<li>${f}</li>`).join('');

    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  modalClose.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  modalCta.addEventListener('click', () => {
    modal.close();
    const contactTrigger = document.querySelector('[data-contact]');
    if (contactTrigger) {
      contactTrigger.click();
    } else {
      location.hash = 'about';
    }
  });

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer =
    'IntersectionObserver' in window && !reduceMotion
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
        )
      : null;

  CLIENT_PRODUCTS.forEach((product, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `mp-card${product.featured ? ' mp-feature' : ''}`;
    card.style.setProperty('--mp-accent', product.accent);
    card.style.setProperty('--mp-delay', `${idx * 85}ms`);
    card.style.setProperty('--mp-float-delay', `${-(idx * 0.9)}s`);
    card.setAttribute('aria-label', `Explore ${product.nameLead}${product.nameAccent} for ${product.client}`);

    card.innerHTML = `
      <span class="mp-client">${product.client}</span>
      <div class="mp-copy">
        <h3 class="mp-title">${product.nameLead}<b>${product.nameAccent}</b></h3>
        <span class="mp-category">${product.category}</span>
        <span class="mp-explore">
          <span class="mp-arrow" aria-hidden="true">→</span>
          <span>Explore</span>
        </span>
      </div>
      <img class="mp-image" src="${product.image}" alt="" loading="lazy" decoding="async">`;

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });

    card.addEventListener('click', () => openProductModal(product));
    grid.append(card);

    if (observer) {
      observer.observe(card);
    } else {
      card.classList.add('is-visible');
    }
  });
})();
