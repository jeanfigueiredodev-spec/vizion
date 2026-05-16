// ==================== STARTUP LEVEL JS ====================

// Enhanced Intersection Observer with damping
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

// Observe all animate elements
document.querySelectorAll('[data-animate]').forEach(el => {
  observer.observe(el);
});

// ==================== NAVBAR SCROLL ====================
const header = document.querySelector('header');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  if (header) {
    if (currentScrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  lastScrollY = currentScrollY;
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ==================== KPI COUNTER ANIMATION ====================
function animateCounters() {
  const kpis = document.querySelectorAll('.kpi');
  if (kpis.length === 0) return;

  const observerKPI = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const kpi = entry.target;
        const target = parseFloat(kpi.textContent);
        const increment = target / 100;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            kpi.textContent = `${target}%`;
            clearInterval(timer);
          } else {
            kpi.textContent = `${Math.floor(current)}%`;
          }
        }, 30);

        observerKPI.unobserve(kpi);
      }
    });
  });

  kpis.forEach(kpi => observerKPI.observe(kpi));
}

animateCounters();

// ==================== HERO PARALLAX ====================
function parallax() {
  const scrolled = window.pageYOffset;
  const parallax = document.querySelector('.hero');
  const speed = 0.5;

  if (parallax) {
    parallax.style.transform = `translateY(${scrolled * speed}px)`;
  }
}

window.addEventListener('scroll', () => {
  requestAnimationFrame(parallax);
});

// ==================== CUSTOM CURSOR ====================
(function () {
  const cursor = document.createElement('div');
  cursor.className = 'cursor-follower';
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  (function loop() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    requestAnimationFrame(loop);
  })();

  // Hover effects
  document.querySelectorAll('.card, .btn, .logo').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(2) rotate(90deg)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1) rotate(0deg)');
  });
})();

// ==================== FORM MICRO-INTERACTIONS ====================
const form = document.getElementById('cta-form');
const email = document.getElementById('cta-email');

if (form && email) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (email.value.trim() !== '' && email.checkValidity()) {
      // Success animation
      form.classList.add('bounce');
      setTimeout(() => {
        window.location.href = 'formulario.html';
      }, 600);
    } else {
      // Shake animation
      email.classList.add('shake');
      setTimeout(() => email.classList.remove('shake'), 500);
      email.focus();
      email.reportValidity();
    }
  });

  // Input floating label effect
  email.addEventListener('focus', () => {
    email.parentElement.classList.add('focused');
  });
  email.addEventListener('blur', () => {
    if (!email.value) {
      email.parentElement.classList.remove('focused');
    }
  });
}

// ==================== LAZY VIDEO LOAD ====================
const videoContainer = document.querySelector('.video-container');
if (videoContainer) {
  const iframe = videoContainer.querySelector('iframe');
  const observerVideo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        iframe.src = iframe.dataset.src || iframe.src;
        observerVideo.unobserve(entry.target);
      }
    });
  });
  observerVideo.observe(videoContainer);
}

// ==================== PROGRESS BAR ====================
window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  const progressBar = document.querySelector('.progress-bar') || (() => {
    const bar = document.createElement('div');
    bar.className = 'progress-bar';
    document.body.appendChild(bar);
    return bar;
  })();

  progressBar.style.width = scrolled + '%';
});

// ==================== MOBILE OPTIMIZATIONS ====================
if ('IntersectionObserver' in window === false) {
  // Fallback for older browsers
  document.querySelectorAll('[data-animate]').forEach(el => {
    el.classList.add('active');
  });
}

// Reduce motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.scrollBehavior = 'auto';
}

// ==================== PERFORMANCE ====================
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    // Post-load optimizations
    document.body.classList.add('js-loaded');
  });
} else {
  setTimeout(() => {
    document.body.classList.add('js-loaded');
  }, 100);
}
