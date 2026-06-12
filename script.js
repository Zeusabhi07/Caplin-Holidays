/* ============================================================
   WANDERLUST TRAVEL AGENCY — JAVASCRIPT
   ============================================================ */

'use strict';

// ============================================================
// NAVBAR — Scroll & Hamburger
// ============================================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveLink();
    toggleScrollTop();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  function updateActiveLink() {
    const sections = ['home', 'about', 'destinations', 'tours', 'features', 'testimonials', 'contact'];
    let current = '';
    sections.forEach(id => {
      const section = document.getElementById(id);
      if (section && window.scrollY >= section.offsetTop - 120) {
        current = id;
      }
    });
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }
})();

// ============================================================
// HERO CAROUSEL
// ============================================================
(function initHeroCarousel() {
  const carousel = document.getElementById('heroCarousel');
  if (!carousel) return;

  const items = carousel.querySelectorAll('.carousel-item');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const indicatorsContainer = document.getElementById('heroIndicators');
  let current = 0;
  let interval;

  if (items.length === 0) return;

  // Create indicators
  items.forEach((_, i) => {
    const ind = document.createElement('div');
    ind.className = 'indicator' + (i === 0 ? ' active' : '');
    ind.addEventListener('click', () => { goTo(i); resetInterval(); });
    indicatorsContainer.appendChild(ind);
  });

  function goTo(index) {
    items[current].classList.remove('active');
    indicatorsContainer.children[current].classList.remove('active');
    
    current = (index + items.length) % items.length;
    
    items[current].classList.add('active');
    indicatorsContainer.children[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); resetInterval(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { next(); resetInterval(); });

  function startInterval() {
    interval = setInterval(next, 7000);
  }
  function resetInterval() {
    clearInterval(interval);
    startInterval();
  }

  startInterval();
})();

// ============================================================
// SCROLL TO TOP
// ============================================================
const scrollTopBtn = document.getElementById('scrollTopBtn');
function toggleScrollTop() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ============================================================
// COUNTER ANIMATION (Hero Stats)
// ============================================================
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const counters = document.querySelectorAll('.stat-num');
let countersStarted = false;
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      counters.forEach(animateCounter);
    }
  });
}, { threshold: 0.3 });

const heroSection = document.getElementById('home');
if (heroSection) heroObserver.observe(heroSection);

// ============================================================
// SEARCH BUTTON
// ============================================================
const searchBtn = document.getElementById('searchBtn');
const searchDestination = document.getElementById('searchDestination');

if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    const destEl = document.getElementById('searchDestination');
    const dest = destEl ? destEl.value.trim() : '';
    const travelersEl = document.getElementById('searchTravelers');
    const travelers = travelersEl ? travelersEl.value : '2';
    if (!dest) {
      showToast('✈ Please enter a destination to search!');
      return;
    }
    showToast(`🔍 Searching packages for ${dest} · ${travelers} ${travelers === '1' ? 'person' : 'people'}…`);
    setTimeout(() => {
      document.getElementById('tours').scrollIntoView({ behavior: 'smooth' });
    }, 1200);
  });
}

if (searchDestination) {
  searchDestination.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchBtn) searchBtn.click();
  });
}

// ============================================================
// TOUR FILTERS
// ============================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const tourCards = document.querySelectorAll('.tour-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    tourCards.forEach((card, i) => {
      const cats = card.dataset.category || '';
      if (filter === 'all' || cats.includes(filter)) {
        card.classList.remove('hidden');
        card.style.opacity = '1';
        card.style.animation = `fadeInUp 0.4s ease ${i * 0.08}s both`;
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ============================================================
// WISHLIST TOGGLE
// ============================================================
document.querySelectorAll('.tour-wishlist').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
    const msg = btn.classList.contains('active')
      ? '❤ Added to wishlist!'
      : '💔 Removed from wishlist.';
    showToast(msg);
  });
});

// ============================================================
// TESTIMONIAL SLIDER
// ============================================================
(function initSlider() {
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('sliderDots');
  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let current = 0;
  let autoInterval;

  // CRITICAL: explicitly set to slide 0 immediately
  track.style.transition = 'none';
  track.style.transform = 'translateX(0%)';
  // Make all cards fully visible (no opacity 0 from observer)
  cards.forEach(card => {
    card.style.opacity = '1';
    card.style.animation = 'none';
  });

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => { goTo(i); resetAuto(); });
    dotsContainer.appendChild(dot);
  });

  function goTo(index) {
    current = (index + total) % total;
    track.style.transition = 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)';
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  document.getElementById('prevBtn').addEventListener('click', () => {
    goTo(current - 1);
    resetAuto();
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    goTo(current + 1);
    resetAuto();
  });

  function startAuto() {
    // Start autoplay after 5 seconds so user sees slide 1 first
    autoInterval = setInterval(() => goTo(current + 1), 5000);
  }
  function resetAuto() {
    clearInterval(autoInterval);
    startAuto();
  }
  // Delay first autoplay by 5 seconds
  setTimeout(startAuto, 5000);
})();

// ============================================================
// NEWSLETTER FORM
// ============================================================
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  showToast(`📩 Subscribed! Welcome to Caplin Holidays, ${email.split('@')[0]}!`);
  document.getElementById('newsletterForm').reset();
  return false;
}

// ============================================================
// CONTACT FORM
// ============================================================
function handleContact(e) {
  e.preventDefault();
  const btn = document.getElementById('submitContactBtn');
  const success = document.getElementById('formSuccess');
  btn.innerHTML = '<span>Sending...</span>';
  btn.style.opacity = '0.8';
  setTimeout(() => {
    btn.innerHTML = '<span>Send My Inquiry</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m22 2-7 20-4-9-9-4 20-7z"></path></svg>';
    btn.style.opacity = '1';
    success.classList.add('show');
    document.getElementById('contactForm').reset();
    setTimeout(() => success.classList.remove('show'), 6000);
  }, 1800);
  return false;
}

// ============================================================
// INTERSECTION OBSERVER — Scroll Animations
// ============================================================
// Scroll animation — exclude testimonial cards (slider handles their visibility)
const animateElements = document.querySelectorAll(
  '.dest-card, .tour-card, .feature-card, .contact-item, .footer-links-col'
);

const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -60px 0px' };
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `fadeInUp 0.6s ease ${i * 0.05}s both`;
      // After animation completes, lock in opacity so filters don't break
      setTimeout(() => { entry.target.style.opacity = '1'; }, 700);
      animObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

animateElements.forEach(el => {
  el.style.opacity = '0';
  animObserver.observe(el);
});







// ============================================================
// DESTINATION CARD CLICK
// ============================================================
document.querySelectorAll('.dest-card').forEach(card => {
  card.addEventListener('click', () => {
    const dest = card.dataset.dest;
    if (dest) {
      showToast(`✈ Exploring ${dest}… Scroll to see tour packages!`);
      setTimeout(() => {
        document.getElementById('tours').scrollIntoView({ behavior: 'smooth' });
      }, 1000);
    }
  });
});

// ============================================================
// FOOTER RIPPLE ANIMATION
// ============================================================
document.querySelectorAll('.social-link, .btn-primary, .btn-outline, .btn-nav').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;width:100px;height:100px;
      border-radius:50%;background:rgba(255,255,255,0.3);
      transform:translate(-50%,-50%) scale(0);
      animation:rippleAnim 0.6s ease-out;
      pointer-events:none;
      left:${e.offsetX}px;top:${e.offsetY}px;
    `;
    if (getComputedStyle(this).position === 'static') {
      this.style.position = 'relative';
    }
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = `@keyframes rippleAnim { to { transform:translate(-50%,-50%) scale(3);opacity:0; } }`;
document.head.appendChild(style);

// ============================================================
// LAZY LOADING PLACEHOLDER
// ============================================================
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  img.style.transition = 'opacity 0.5s ease';
  img.style.opacity = '0';
  if (img.complete) {
    img.style.opacity = '1';
  } else {
    img.addEventListener('load', () => { img.style.opacity = '1'; });
  }
});

// ============================================================
// ON LOAD
// ============================================================
window.addEventListener('load', () => {
  // Start counter if hero visible
  const heroVis = heroSection && heroSection.getBoundingClientRect().top < window.innerHeight;
  if (heroVis && !countersStarted) {
    countersStarted = true;
    counters.forEach(animateCounter);
  }

  // GSAP stagger text animation for hero title (looping coming and vanishing effect)
  if (typeof gsap !== 'undefined') {
    // Set perspective on the parent to enable nice 3D rotation
    gsap.set('.hero-title', { perspective: 800 });
    
    const tl = gsap.timeline({ repeat: -1 });
    
    tl.fromTo('.hero-title .word', 
      {
        opacity: 0,
        y: 40,
        rotateX: -25,
        transformOrigin: "50% 50% -50px"
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: 'power4.out'
      }
    )
    .to({}, { duration: 4 }) // Hold text visible for 4 seconds
    .to('.hero-title .word', 
      {
        opacity: 0,
        y: -30,
        rotateX: 25,
        transformOrigin: "50% 50% -50px",
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.in'
      }
    )
    .to({}, { duration: 0.8 }); // Wait 0.8 seconds before repeating
  }
});

// Background fade animation for hero section
if (typeof gsap !== 'undefined') {
  const bgTl = gsap.timeline({ repeat: -1 });
  bgTl.to('.hero', { opacity: 0.8, duration: 2, ease: 'power1.inOut' })
       .to('.hero', { opacity: 1, duration: 2, ease: 'power1.inOut' });
}

