/* ===================================================
   TRINEEB EDUCATION – JavaScript
   =================================================== */

'use strict';

// ── Navbar scroll effect ──────────────────────────────
const navbar = document.getElementById('navbar');
function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });

// ── Mobile hamburger menu ─────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Back to Top button ────────────────────────────────
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Scroll-triggered fade-in animations ──────────────
function initFadeIn() {
  const animatables = document.querySelectorAll(
    '.why-card, .service-card, .dest-card, .course-card, ' +
    '.story-card, .partner-logo, .schol-card, .tl-content, ' +
    '.section-header, .about-inner > *, .scholarship-inner > *, ' +
    '.contact-inner > *'
  );

  animatables.forEach((el, i) => {
    el.classList.add('fade-in');
    // stagger siblings in the same grid
    const parent = el.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children);
      const idx = siblings.indexOf(el);
      if (idx < 6) el.style.transitionDelay = `${idx * 0.07}s`;
    }
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  animatables.forEach(el => io.observe(el));
}
initFadeIn();

// ── FAQ accordion ─────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    document.querySelectorAll('.faq-question').forEach(b => b.setAttribute('aria-expanded', 'false'));

    // Toggle clicked
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ── Google Sheets Integration ─────────────────────────
// Replace the URL below with your deployed Apps Script Web App URL
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbw_8T4nQH0YAMfsyWOv3OtFJ12LDPSdQN6bS8VbBbwx02v3LOU5n7vftCVqkFJDxHNj7w/exec';

async function submitToSheet(payload) {
  const response = await fetch(SHEET_URL, {
    method: 'POST',
    mode: 'no-cors', // required for Apps Script
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  // no-cors means we can't read the response body, but the data still goes through
  return true;
}

function handleFormSubmit(form, source) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    // Collect form data
    const inputs  = form.querySelectorAll('input, select, textarea');
    const fields  = {};
    inputs.forEach(input => {
      if (input.placeholder) fields[input.placeholder] = input.value;
      if (input.id)          fields[input.id]          = input.value;
    });

    const payload = {
      source:  source,
      name:    form.querySelector('input[type="text"]')?.value  || fields['cf-name']  || '',
      mobile:  form.querySelector('input[type="tel"]')?.value   || fields['cf-phone'] || '',
      email:   form.querySelector('input[type="email"]')?.value || fields['cf-email'] || '',
      course:  form.querySelectorAll('select')[0]?.value        || fields['cf-course'] || '',
      country: form.querySelectorAll('select')[1]?.value        || fields['cf-country'] || '',
      message: form.querySelector('textarea')?.value            || '',
    };

    btn.textContent = 'Submitting…';
    btn.disabled = true;

    try {
      if (SHEET_URL && SHEET_URL !== 'YOUR_APPS_SCRIPT_WEB_APP_URL') {
        await submitToSheet(payload);
      }

      // Success state
      btn.textContent = '✓ Submitted Successfully';
      btn.style.background   = 'var(--success)';
      btn.style.borderColor  = 'var(--success)';

      setTimeout(() => {
        form.reset();
        btn.textContent       = originalText;
        btn.style.background  = '';
        btn.style.borderColor = '';
        btn.disabled          = false;
      }, 4000);

    } catch (err) {
      btn.textContent = 'Something went wrong — try again';
      btn.style.background  = '#c62828';
      btn.style.borderColor = '#c62828';
      setTimeout(() => {
        btn.textContent       = originalText;
        btn.style.background  = '';
        btn.style.borderColor = '';
        btn.disabled          = false;
      }, 3000);
    }
  });
}

const heroForm    = document.getElementById('heroForm');
const contactForm = document.getElementById('contactForm');
if (heroForm)    handleFormSubmit(heroForm,    'Hero Form');
if (contactForm) handleFormSubmit(contactForm, 'Contact Form');

// ── Active nav link on scroll ────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

function setActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const anchor = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (anchor) {
      anchor.style.color = (scrollY >= top && scrollY < top + height)
        ? 'var(--gold)'
        : '';
    }
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });

// ── Smooth scroll for all anchor links ───────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
