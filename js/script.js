// Mr. Shine Window Cleaning — site interactions

document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.classList.toggle('is-active', isOpen);
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Header shadow / condense on scroll
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 6px 24px rgba(0,0,0,0.25)';
    } else {
      header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Quote form submit — posts to Formspree
  const form = document.getElementById('quote-form');
  const successMsg = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      successMsg.classList.remove('show', 'form-error');

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          successMsg.textContent = "Thanks! Your request has been received — we'll be in touch shortly.";
          successMsg.classList.add('show');
          form.reset();
        } else {
          throw new Error('Form submission failed');
        }
      } catch (err) {
        successMsg.textContent = 'Something went wrong sending your request. Please call or email us directly.';
        successMsg.classList.add('show', 'form-error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => successMsg.classList.remove('show'), 8000);
      }
    });
  }

  // Reveal-on-scroll animation
  const revealTargets = document.querySelectorAll(
    '.service-card, .why-card, .testimonial-card, .about-text, .about-visual, .contact-form, .contact-info'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => observer.observe(el));
});
