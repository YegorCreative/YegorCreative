/* ===================================
   BACK TO TOP BUTTON FUNCTIONALITY
   =================================== */

(function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  
  if (!backToTopBtn) {
    return;
  }

  // Show button after scrolling 500px
  const handleScroll = () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  };

  // Smooth scroll to top with prefers-reduced-motion support
  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  };

  window.addEventListener('scroll', handleScroll);
  backToTopBtn.addEventListener('click', handleClick);
})();

/* ===================================
   MORE SHEET (mobile tab bar)
   =================================== */

(function initMoreSheet() {
  const moreButton = document.getElementById('navMore');
  const sheet = document.getElementById('navMoreSheet');
  const header = document.querySelector('header.mainHeading');

  if (!moreButton || !sheet) {
    return;
  }

  const mobileQuery = window.matchMedia('(max-width: 999px)');
  const panel = sheet.querySelector('.yc-sheet__panel');
  const backdrop = sheet.querySelector('.yc-sheet__backdrop');
  const pageParts = document.querySelectorAll('main, footer.footFooter, .back-to-top');
  let lockedScrollY = 0;
  let scrollLocked = false;

  const isOpen = () => !sheet.hasAttribute('hidden');

  const focusable = () => {
    return Array.from(sheet.querySelectorAll('a')).filter((el) => el.getClientRects().length > 0);
  };

  const lockScroll = () => {
    if (scrollLocked) {
      return;
    }
    lockedScrollY = window.scrollY || 0;
    const gap = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.body.style.position = 'fixed';
    document.body.style.top = '-' + lockedScrollY + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    if (gap) {
      document.body.style.paddingRight = gap + 'px';
    }
    scrollLocked = true;
  };

  const unlockScroll = () => {
    if (!scrollLocked) {
      return;
    }
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.paddingRight = '';
    scrollLocked = false;
    window.scrollTo(0, lockedScrollY);
  };

  const setPageInert = (on) => {
    pageParts.forEach((el) => {
      if (on) {
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('inert');
      }
    });
    if (header) {
      if (on) {
        header.setAttribute('inert', '');
      } else {
        header.removeAttribute('inert');
      }
    }
  };

  const closeSheet = (restoreFocus) => {
    if (!isOpen()) {
      return;
    }
    sheet.classList.remove('is-open');
    moreButton.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('nav-open');
    setPageInert(false);
    unlockScroll();
    const finish = () => {
      sheet.setAttribute('hidden', '');
      if (restoreFocus) {
        moreButton.focus({ preventScroll: true });
      }
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      finish();
    } else {
      window.setTimeout(finish, 180);
    }
  };

  const openSheet = () => {
    if (!mobileQuery.matches || isOpen()) {
      return;
    }
    sheet.removeAttribute('hidden');
    moreButton.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('nav-open');
    lockScroll();
    setPageInert(true);
    window.requestAnimationFrame(() => {
      sheet.classList.add('is-open');
      const first = sheet.querySelector('a');
      if (first) {
        first.focus({ preventScroll: true });
      }
    });
  };

  moreButton.addEventListener('click', () => {
    if (isOpen()) {
      closeSheet(true);
    } else {
      openSheet();
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', () => closeSheet(true));
  }

  document.querySelectorAll('.yc-tabbar a').forEach((link) => {
    link.addEventListener('click', () => closeSheet(false));
  });

  sheet.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      closeSheet(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen()) {
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSheet(true);
      return;
    }
    if (e.key !== 'Tab') {
      return;
    }
    const items = focusable();
    if (items.length === 0) {
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !sheet.contains(active))) {
      e.preventDefault();
      last.focus({ preventScroll: true });
    } else if (!e.shiftKey && (active === last || !sheet.contains(active))) {
      e.preventDefault();
      first.focus({ preventScroll: true });
    }
  });

  const onBreakpoint = () => {
    if (!mobileQuery.matches) {
      sheet.classList.remove('is-open');
      sheet.setAttribute('hidden', '');
      moreButton.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('nav-open');
      setPageInert(false);
      unlockScroll();
    }
  };

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', onBreakpoint);
  } else if (typeof mobileQuery.addListener === 'function') {
    mobileQuery.addListener(onBreakpoint);
  }
})();

/* ===================================
   CODE QUOTE TILT INTERACTION
   =================================== */

(function initCodeQuoteTilt() {
  const codeQuote = document.querySelector('.code-quote');
  
  if (!codeQuote) {
    return;
  }
  
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  // Check if touch device
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  // Only enable tilt on non-touch devices with motion enabled
  if (prefersReducedMotion || isTouchDevice) {
    return;
  }
  
  const handleMouseMove = (e) => {
    const rect = codeQuote.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -3;
    const rotateY = ((x - centerX) / centerX) * 3;
    
    codeQuote.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };
  
  const handleMouseLeave = () => {
    codeQuote.style.transform = '';
  };
  
  codeQuote.addEventListener('mousemove', handleMouseMove);
  codeQuote.addEventListener('mouseleave', handleMouseLeave);
})();

/* ===================================
   YC CODE BANNER
   =================================== */

(function initYcCodeBanner() {
  const banners = document.querySelectorAll('.yc-codebanner');

  if (!banners || banners.length === 0) {
    return;
  }

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  banners.forEach((banner) => {
    const lines = Array.from(banner.querySelectorAll('.yc-codebanner__line'));
    if (lines.length === 0) {
      return;
    }

    banner.setAttribute('data-yc-anim', 'true');

    let cursor = banner.querySelector('.yc-codebanner__cursor');
    if (!cursor) {
      cursor = document.createElement('span');
      cursor.className = 'yc-codebanner__cursor';
      cursor.setAttribute('aria-hidden', 'true');
    }

    lines.forEach((line) => line.classList.remove('is-revealed'));

    let index = 0;

    const revealNext = () => {
      const line = lines[index];
      if (!line) {
        return;
      }

      line.classList.add('is-revealed');

      const code = line.querySelector('.yc-codebanner__code');
      if (code) {
        code.appendChild(cursor);
      }

      index += 1;
      if (index >= lines.length) {
        return;
      }

      const delay = 220 + Math.floor(Math.random() * 101);
      window.setTimeout(revealNext, delay);
    };

    window.setTimeout(revealNext, 220);
  });
})();

/* ===================================
   PORTFOLIO FILTERS (portfolio.html)
   =================================== */

(function initPortfolioFilters() {
  const filterBar = document.querySelector('.pf-filterbar');
  if (!filterBar) {
    return;
  }

  const filterButtons = Array.from(filterBar.querySelectorAll('.pf-filter'));
  const cards = Array.from(document.querySelectorAll('.pf-card'));

  if (filterButtons.length === 0 || cards.length === 0) {
    return;
  }

  const setActiveButton = (activeButton) => {
    filterButtons.forEach((btn) => {
      const isActive = btn === activeButton;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  };

  const applyFilter = (filterValue) => {
    const normalized = (filterValue || 'all').toLowerCase();
    cards.forEach((card) => {
      const category = (card.getAttribute('data-category') || '').toLowerCase();
      const shouldShow = normalized === 'all' || category === normalized;
      card.hidden = !shouldShow;
    });
  };

  filterBar.addEventListener('click', (e) => {
    const button = e.target.closest('.pf-filter');
    if (!button) {
      return;
    }
    const filterValue = button.getAttribute('data-filter') || 'all';
    setActiveButton(button);
    applyFilter(filterValue);
  });

  // Default state
  const defaultButton = filterButtons.find((btn) => (btn.getAttribute('data-filter') || '') === 'all') || filterButtons[0];
  setActiveButton(defaultButton);
  applyFilter(defaultButton.getAttribute('data-filter') || 'all');
})();

(function initInquiryForms() {
  const forms = document.querySelectorAll('form[action*="formsubmit.co"]');
  forms.forEach((form) => {
    form.addEventListener('submit', () => {
      const btn = form.querySelector('[type="submit"]');
      if (!btn || btn.disabled) return;
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      btn.textContent = 'Sending…';
    });
  });
})();
