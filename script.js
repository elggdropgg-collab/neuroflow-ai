// ===== FAQ Accordion =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    // Close all other items
    faqItems.forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
      }
    });
    
    // Toggle current item
    item.classList.toggle('active');
  });
});

// ===== Typing Effect for Hero Subtitle =====
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
  const originalText = heroSubtitle.textContent;
  heroSubtitle.innerHTML = '';
  
  const words = originalText.split(' ');
  
  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.textContent = word;
    span.style.opacity = '0';
    span.style.transition = 'opacity 0.4s ease';
    heroSubtitle.appendChild(span);
    
    setTimeout(() => {
      span.style.opacity = '1';
    }, index * 30);
  });
}

// ===== Gradient Text Effect for Headings =====
document.querySelectorAll('.gradient-text, h1, h2').forEach(element => {
  if (!element.classList.contains('gradient-text')) {
    const gradient = 'linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)';
    element.style.background = gradient;
    element.style.webkitBackgroundClip = 'text';
    element.style.webkitTextFillColor = 'transparent';
    element.style.backgroundClip = 'text';
  }
});

// ===== Counter Animation =====
const counters = document.querySelectorAll('.stat-number[data-count]');

// Animate counters when they come into view
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.5
};

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const element = entry.target;
      const targetValue = parseInt(element.getAttribute('data-count'));
      const currentText = element.textContent.replace(/\D/g, '');
      
      // Only animate if not already animated
      if (currentText === '0') {
        animateCounter(element, targetValue);
      }
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function animateCounter(element, targetValue) {
  const duration = 2000; // 2 seconds
  const steps = 60;
  const increment = targetValue / steps;
  const startTime = performance.now();
  
  function updateCounter() {
    const now = performance.now();
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function (easeOutCubic)
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * targetValue);
    
    element.textContent = current.toLocaleString('ru-RU');
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      // Add the final + sign if target is over 1000
      if (targetValue > 1000) {
        element.textContent += '+';
      }
    }
  }
  
  requestAnimationFrame(updateCounter);
}

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      
      // Remove active class from all nav links
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
      });
      
      // Add active class to clicked link
      this.classList.add('active');
      
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.1)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ===== Active Nav Link Highlight =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNavLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (pageYOffset >= sectionTop - 150) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href').includes(current)) {
      a.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);

// ===== Preloader =====
window.addEventListener('load', () => {
  const preloader = document.querySelector('body');
  if (preloader) {
    // Smooth fade-in effect already handled by CSS animations
  }
});

// ===== Hero Text Reveal (optional enhancement) =====
const heroText = document.querySelector('.hero-subtitle');
if (heroText) {
  const words = heroText.textContent.split(' ');
  heroText.innerHTML = '';
  
  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.textContent = word;
    span.style.opacity = '0';
    span.style.transition = 'opacity 0.5s ease';
    heroText.appendChild(span);
    
    setTimeout(() => {
      span.style.opacity = '1';
    }, index * 50);
  });
}

console.log('LLM Agents App - Website loaded successfully! 🚀');
