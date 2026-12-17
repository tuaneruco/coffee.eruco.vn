document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar scroll state & mobile menu toggle
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }

  // 2. Menu Tabs (Drinks / Food / Takeaway)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuPanels = document.querySelectorAll('.menu-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => b.classList.remove('active'));
      menuPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  // 3. Render 53-Photo Gallery with Category Filtering
  const galleryGrid = document.getElementById('galleryGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let currentFiltered = [...ERUCO_GALLERY];

  function renderGallery(filter = 'all') {
    if (!galleryGrid) return;
    currentFiltered =
      filter === 'all'
        ? [...ERUCO_GALLERY]
        : ERUCO_GALLERY.filter((item) => item.category === filter);

    galleryGrid.innerHTML = currentFiltered
      .map(
        (item, idx) => `
      <div class="gallery-item" data-index="${idx}" role="button" tabindex="0" aria-label="${item.caption}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        <div class="gallery-item__info">
          <span>${item.caption}</span>
          <span class="gallery-item__badge">${item.label}</span>
        </div>
      </div>
    `
      )
      .join('');

    galleryGrid.querySelectorAll('.gallery-item').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.index);
        openLightbox(currentFiltered, idx);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const idx = Number(el.dataset.index);
          openLightbox(currentFiltered, idx);
        }
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  renderGallery('all');

  // 4. Lightbox Modal for all images on the page
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let lightboxList = [];
  let lightboxIndex = 0;

  function updateLightbox() {
    const item = lightboxList[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightboxMeta.textContent = `${item.label} • Ảnh ${lightboxIndex + 1} / ${lightboxList.length}`;
  }

  function openLightbox(list, index) {
    lightboxList = list;
    lightboxIndex = index;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length;
      updateLightbox();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      lightboxIndex = (lightboxIndex + 1) % lightboxList.length;
      updateLightbox();
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length;
      updateLightbox();
    }
    if (e.key === 'ArrowRight') {
      lightboxIndex = (lightboxIndex + 1) % lightboxList.length;
      updateLightbox();
    }
  });

  // Make any [data-lightbox-src] clickable to open in lightbox
  document.querySelectorAll('[data-lightbox-src]').forEach((card) => {
    card.addEventListener('click', () => {
      const src = card.dataset.lightboxSrc;
      const idx = ERUCO_GALLERY.findIndex((i) => i.src === src);
      if (idx !== -1) {
        openLightbox(ERUCO_GALLERY, idx);
      }
    });
  });

  // 5. Contact / Booking Form Handler
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('guestName').value.trim();
      const service = document.getElementById('serviceType').value;
      formFeedback.textContent = `Cảm ơn ${name || 'bạn'}! Yêu cầu "${service}" đã được ghi nhận. ERUCO sẽ liên hệ lại qua SĐT/Zalo trong ít phút (Hotline: 0898.429.240).`;
      formFeedback.style.display = 'block';
      contactForm.reset();
    });
  }
});
