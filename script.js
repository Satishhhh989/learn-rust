/* ===================================
   Learn Rust — Script
   Smooth scroll + fade-in on scroll
   =================================== */

(function () {
  'use strict';

  // --- Smooth scroll to roadmap ---
  const startButton = document.getElementById('start-button');

  if (startButton) {
    startButton.addEventListener('click', function () {
      const roadmap = document.getElementById('roadmap');
      if (roadmap) {
        roadmap.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // --- Fade-in on scroll (Intersection Observer) ---
  const steps = document.querySelectorAll('.step');

  if ('IntersectionObserver' in window && steps.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    steps.forEach(function (step) {
      observer.observe(step);
    });
  } else {
    // Fallback: show everything immediately
    steps.forEach(function (step) {
      step.classList.add('is-visible');
    });
  }
})();
