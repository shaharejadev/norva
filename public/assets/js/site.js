/*
 * Norva site script (vanilla, no dependencies).
 * 1. Header layout: inline links when the whole row fits, popover menu when it does not.
 * 2. Header hides on scroll down, returns on scroll up.
 * 3. Hero button leans toward the pointer (hover devices, motion allowed).
 * 4. Figures roll in when their section is in view.
 * 5. Footer rays fade in when visible.
 * 6. Audience carousel: previous / next buttons for the scroll-snap track.
 */
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  const header = document.querySelector('.site-header');
  const inner = header && header.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  const menuButton = header && header.querySelector('.menu-button');

  const menuOpen = () => {
    try {
      return !!menu && menu.matches(':popover-open');
    } catch (e) {
      return false;
    }
  };

  /* 1. Inline or collapsed navigation, measured, never a fixed breakpoint */
  if (header && inner && menu) {
    let lastWidth = 0;

    const layout = () => {
      const width = header.clientWidth;
      const wasWide = header.classList.contains('is-wide');
      if (!wasWide && width <= lastWidth) {
        lastWidth = width;
        return;
      }
      lastWidth = width;

      const wasOpen = menuOpen();
      header.classList.add('is-measuring', 'is-wide');
      menu.removeAttribute('popover');
      const fits = inner.scrollWidth <= inner.clientWidth;
      if (!fits) {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') menu.showPopover();
      }
      requestAnimationFrame(() => header.classList.remove('is-measuring'));
    };

    new ResizeObserver(layout).observe(header);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    layout();
  }

  /* The menu button reflects the popover state for assistive tech */
  if (menu && menuButton) {
    const syncMenuState = () => menuButton.setAttribute('aria-expanded', String(menuOpen()));
    menu.addEventListener('toggle', syncMenuState);
    syncMenuState();
  }

  /* In-page links inside the drawer close it before the page scrolls */
  if (menu) {
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a') && menuOpen() && typeof menu.hidePopover === 'function') {
        menu.hidePopover();
      }
    });
  }

  /* 2. Hide on scroll down */
  if (header) {
    let lastY = window.scrollY;
    let ticking = false;
    let holdOpenUntil = 0;

    const holdOpen = () => {
      holdOpenUntil = performance.now() + 900;
    };

    // A link jump is still "scrolling down"; keep the header up after it.
    document.addEventListener('click', (event) => {
      if (event.target.closest('a[href^="#"]')) holdOpen();
    });
    window.addEventListener('hashchange', holdOpen);

    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (Math.abs(y - lastY) > 6) {
            const down = y > lastY;
            const hide =
              down &&
              y > 160 &&
              performance.now() > holdOpenUntil &&
              !menuOpen() &&
              !header.contains(document.activeElement);
            header.dataset.hidden = String(hide);
            lastY = y;
          }
          ticking = false;
        });
      },
      { passive: true }
    );

    header.addEventListener('focusin', () => {
      header.dataset.hidden = 'false';
    });
  }

  /* 3. Magnetic hero button */
  const cta = document.querySelector('.hero-cta');
  const canLean = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
  if (cta && canLean) {
    cta.addEventListener('pointermove', (event) => {
      const rect = cta.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
      cta.style.setProperty('--mx', `${x.toFixed(1)}px`);
      cta.style.setProperty('--my', `${y.toFixed(1)}px`);
    });
    cta.addEventListener('pointerleave', () => {
      cta.style.removeProperty('--mx');
      cta.style.removeProperty('--my');
    });
  }

  /* 4. Figures roll once when their section is in view */
  document.querySelectorAll('[data-in-view]').forEach((section) => {
    if (!('IntersectionObserver' in window)) {
      section.classList.add('is-in');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          section.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(section);
  });

  /* 5. Footer rays */
  const rays = document.querySelector('.footer-rays');
  if (rays) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            rays.classList.add('is-in');
            io.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      io.observe(rays);
    } else {
      rays.classList.add('is-in');
    }
  }

  /* 6. Audience carousel: buttons step by one card; the track itself stays scrollable */
  document.querySelectorAll('[data-carousel]').forEach((track) => {
    const scope = track.closest('section') || document;
    const prev = scope.querySelector('[data-carousel-prev]');
    const next = scope.querySelector('[data-carousel-next]');
    if (!prev || !next) return;

    const smooth = window.matchMedia('(prefers-reduced-motion: no-preference)').matches ? 'smooth' : 'auto';

    const step = () => {
      const card = track.firstElementChild;
      if (!card) return track.clientWidth;
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      return card.getBoundingClientRect().width + gap;
    };

    const updateControls = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      const overflows = max > 0;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
      track.tabIndex = overflows ? 0 : -1;
      const controls = scope.querySelector('.who-controls');
      if (controls) controls.dataset.empty = String(!overflows);
    };

    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth }));
    track.addEventListener('scroll', updateControls, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(updateControls).observe(track);
    updateControls();
  });
})();
