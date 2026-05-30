/**
 * AlgorySoft — Main JavaScript
 * GSAP animations, scroll triggers, nav behavior, counters
 */

document.addEventListener('DOMContentLoaded', () => {
  // Register GSAP ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  initHeaderScroll();
  initMobileDrawer();
  initHeroAnimations();
  initCategoryAnimations();
  initProductCardAnimations();
  initTestimonials();
  initStatsCounters();
  initCtaBanner();
  initFooterAnimations();
  initCurrencyToggle();
});

/* --------------------------------------------------------------------------
   Header scroll — glass morphism on scroll
   -------------------------------------------------------------------------- */
const initHeaderScroll = () => {
  const header = document.getElementById('site-header');
  if (!header) return;

  const toggleScrolled = (scrolled) => {
    header.classList.toggle('is-scrolled', scrolled);
  };

  // Initial check
  toggleScrolled(window.scrollY > 20);

  ScrollTrigger.create({
    start: 'top -20',
    end: 99999,
    onEnter: () => toggleScrolled(true),
    onLeaveBack: () => toggleScrolled(false),
  });
};

/* --------------------------------------------------------------------------
   Mobile drawer
   -------------------------------------------------------------------------- */
const initMobileDrawer = () => {
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const closeBtn = document.getElementById('drawer-close');

  if (!hamburger || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    hamburger.classList.add('is-active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', openDrawer);
  overlay?.addEventListener('click', closeDrawer);
  closeBtn?.addEventListener('click', closeDrawer);

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
};

/* --------------------------------------------------------------------------
   Hero section — staggered entrance
   -------------------------------------------------------------------------- */
const initHeroAnimations = () => {
  const badge = document.querySelector('[data-hero-animate="badge"]');
  const titleLines = document.querySelectorAll('.hero__title-line');
  const subtext = document.querySelector('[data-hero-animate="subtext"]');
  const pills = document.querySelectorAll('.hero__pill');
  const ctas = document.querySelector('[data-hero-animate="ctas"]');
  const serviceCards = document.querySelectorAll('.service-card');

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

  if (badge) {
    gsap.set(badge, { opacity: 0 });
    tl.to(badge, { opacity: 1, duration: 0.5 }, 0.1);
  }

  if (titleLines.length) {
    gsap.set(titleLines, { opacity: 0 });
    tl.to(titleLines, { opacity: 1, duration: 0.55, stagger: 0.08 }, 0.15);
  }

  if (subtext) {
    gsap.set(subtext, { opacity: 0 });
    tl.to(subtext, { opacity: 1, duration: 0.5 }, 0.4);
  }

  if (pills.length) {
    gsap.set(pills, { opacity: 0 });
    tl.to(pills, { opacity: 1, duration: 0.4, stagger: 0.05 }, 0.5);
  }

  if (ctas) {
    gsap.set(ctas, { opacity: 0 });
    tl.to(ctas, { opacity: 1, duration: 0.45 }, 0.65);
  }

  if (serviceCards.length) {
    gsap.set(serviceCards, { opacity: 0, y: 32 });
    tl.to(
      serviceCards,
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' },
      0.55
    );
  }
};

/* --------------------------------------------------------------------------
   Category strip — fade + scale on scroll
   -------------------------------------------------------------------------- */
const initCategoryAnimations = () => {
  const cards = document.querySelectorAll('[data-category-card]');
  if (!cards.length) return;

  gsap.set(cards, { opacity: 0, scale: 0.9 });

  ScrollTrigger.batch(cards, {
    start: 'top 90%',
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        overwrite: true,
      });
    },
    once: true,
  });
};

/* --------------------------------------------------------------------------
   Product cards — staggered fade-up per section
   -------------------------------------------------------------------------- */
const initProductCardAnimations = () => {
  const grids = document.querySelectorAll('[data-product-grid]');

  grids.forEach((grid) => {
    const cards = grid.querySelectorAll('[data-product-card]');
    if (!cards.length) return;

    gsap.set(cards, { opacity: 0, y: 48 });

    ScrollTrigger.create({
      trigger: grid,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
        });
      },
    });
  });
};

/* --------------------------------------------------------------------------
   Testimonials carousel
   -------------------------------------------------------------------------- */
const initTestimonials = () => {
  const carousel = document.querySelector('[data-testimonials-carousel]');
  const track = document.querySelector('[data-testimonials-track]');
  const dotsContainer = document.querySelector('[data-testimonials-dots]');
  if (!carousel || !track) return;

  const cards = track.querySelectorAll('[data-testimonial-card]');
  const prevBtn = carousel.querySelector('.testimonials__nav--prev');
  const nextBtn = carousel.querySelector('.testimonials__nav--next');

  let currentIndex = 0;
  let slidesPerView = 3;

  const getSlidesPerView = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  const getMaxIndex = () => Math.max(0, cards.length - slidesPerView);

  const buildDots = () => {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const totalSlides = getMaxIndex() + 1;
    for (let i = 0; i < totalSlides; i += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `testimonials__dot${i === currentIndex ? ' is-active' : ''}`;
      dot.setAttribute('aria-label', `Go to testimonial slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  };

  const updateNav = () => {
    if (prevBtn) prevBtn.disabled = currentIndex <= 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= getMaxIndex();
    dotsContainer?.querySelectorAll('.testimonials__dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentIndex);
    });
  };

  const goToSlide = (index) => {
    currentIndex = Math.max(0, Math.min(index, getMaxIndex()));
    const card = cards[0];
    if (!card) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    const cardWidth = card.offsetWidth + gap;
    const offset = currentIndex * cardWidth;

    gsap.to(track, {
      x: -offset,
      duration: 0.55,
      ease: 'power3.inOut',
    });

    updateNav();
  };

  prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));

  const onResize = () => {
    slidesPerView = getSlidesPerView();
    if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
    buildDots();
    goToSlide(currentIndex);
  };

  window.addEventListener('resize', onResize);
  buildDots();
  goToSlide(0);

  // Scroll entrance
  gsap.set(cards, { opacity: 0, y: 32 });
  ScrollTrigger.create({
    trigger: '.testimonials',
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      });
    },
  });
};

/* --------------------------------------------------------------------------
   CTA banner — scale in on scroll
   -------------------------------------------------------------------------- */
const initCtaBanner = () => {
  const banner = document.querySelector('[data-cta-banner]');
  if (!banner) return;

  gsap.set(banner, { opacity: 0, y: 40, scale: 0.98 });

  ScrollTrigger.create({
    trigger: banner,
    start: 'top 88%',
    once: true,
    onEnter: () => {
      gsap.to(banner, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        ease: 'power3.out',
      });
    },
  });
};

/* --------------------------------------------------------------------------
   Stats bar — counter animation on scroll enter
   -------------------------------------------------------------------------- */
const initStatsCounters = () => {
  const statItems = document.querySelectorAll('[data-stat]');
  if (!statItems.length) return;

  const animateCounter = (el, target, suffix = '') => {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = Math.round(obj.val) + suffix;
      },
    });
  };

  const animateText = (el, text) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        onStart: () => {
          el.textContent = text;
        },
      }
    );
  };

  ScrollTrigger.create({
    trigger: '.stats',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      statItems.forEach((item, index) => {
        const numberEl = item.querySelector('.stats__number');
        if (!numberEl) return;

        const count = numberEl.dataset.count;
        const suffix = numberEl.dataset.suffix || '';
        const text = numberEl.dataset.text;

        gsap.from(item, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power2.out',
        });

        if (text) {
          animateText(numberEl, text);
        } else if (count) {
          animateCounter(numberEl, parseInt(count, 10), suffix);
        }
      });
    },
  });
};

/* --------------------------------------------------------------------------
   Footer columns — staggered fade-up
   -------------------------------------------------------------------------- */
const initFooterAnimations = () => {
  const cols = document.querySelectorAll('[data-footer-col]');
  if (!cols.length) return;

  gsap.set(cols, { opacity: 0, y: 32 });

  ScrollTrigger.create({
    trigger: '.site-footer__main',
    start: 'top 90%',
    once: true,
    onEnter: () => {
      gsap.to(cols, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      });
    },
  });
};

/* --------------------------------------------------------------------------
   Currency toggle (INR / USD)
   -------------------------------------------------------------------------- */
const initCurrencyToggle = () => {
  const toggle = document.querySelector('.currency-toggle');
  if (!toggle) return;

  const spans = toggle.querySelectorAll('span');
  let isINR = true;

  toggle.addEventListener('click', () => {
    isINR = !isINR;
    spans.forEach((span) => span.classList.remove('currency-toggle__active'));
    spans[isINR ? 0 : 2]?.classList.add('currency-toggle__active');
  });
};
