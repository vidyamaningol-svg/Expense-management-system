const loadingOverlay = document.getElementById('loading-overlay');
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.getElementById('back-to-top');
const bankSearch = document.getElementById('bank-search');
const bankCards = Array.from(document.querySelectorAll('.bank-card'));
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');
const testimonialText = document.getElementById('testimonial-text');
const testimonialName = document.getElementById('testimonial-name');
const testimonialRole = document.getElementById('testimonial-role');
const carouselDots = document.getElementById('carousel-dots');
const counterItems = document.querySelectorAll('.counter');

const testimonials = [
  {
    quote: '“KVG gave our team a calm, confident way to track expenses across five regions.”',
    name: 'Mina Patel',
    role: 'VP of Finance, Aurelia Group'
  },
  {
    quote: '“The analytics feel luxurious, intuitive, and incredibly quick to act on.”',
    name: 'Daniel Brooks',
    role: 'COO, Northstar Labs'
  },
  {
    quote: '“We replaced three tools and finally got one beautiful source of truth.”',
    name: 'Sofia Alvarez',
    role: 'Founder, Prism Capital'
  }
];

let testimonialIndex = 0;
let autoRotate;

function initializeTheme() {
  const savedTheme = localStorage.getItem('finora-theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light');
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

function toggleTheme() {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  localStorage.setItem('finora-theme', isLight ? 'light' : 'dark');
  themeToggle.innerHTML = isLight
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}

function toggleMenu() {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
}

function handleScroll() {
  backToTop.classList.toggle('visible', window.scrollY > 320);
}

function revealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((item) => observer.observe(item));
}

function animateCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = Number(counter.dataset.target);
        let current = 0;
        const duration = 1200;
        const stepTime = Math.max(20, Math.floor(duration / target));

        const timer = setInterval(() => {
          current += 1;
          counter.textContent = current;
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          }
        }, stepTime);

        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.6 });

  counterItems.forEach((item) => observer.observe(item));
}

function filterBanks() {
  const query = bankSearch.value.trim().toLowerCase();
  bankCards.forEach((card) => {
    const name = card.dataset.name.toLowerCase();
    card.style.display = name.includes(query) ? 'block' : 'none';
  });
}

function renderTestimonials() {
  const item = testimonials[testimonialIndex];
  testimonialText.textContent = item.quote;
  testimonialName.textContent = item.name;
  testimonialRole.textContent = item.role;

  Array.from(carouselDots.children).forEach((dot, index) => {
    dot.classList.toggle('active', index === testimonialIndex);
  });
}

function cycleTestimonials(direction = 1) {
  testimonialIndex = (testimonialIndex + direction + testimonials.length) % testimonials.length;
  renderTestimonials();
}

function startCarousel() {
  clearInterval(autoRotate);
  autoRotate = setInterval(() => cycleTestimonials(1), 6000);
}

function handleContactSubmit(event) {
  event.preventDefault();
  const nameField = contactForm.querySelector('input[name="name"]');
  const emailField = contactForm.querySelector('input[name="email"]');
  const messageField = contactForm.querySelector('textarea[name="message"]');
  const name = nameField.value.trim();
  const email = emailField.value.trim();
  const message = messageField.value.trim();

  if (!name || !email || !message) {
    formFeedback.textContent = 'Please complete every field before sending.';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formFeedback.textContent = 'Please enter a valid email address.';
    return;
  }

  formFeedback.textContent = 'Thanks! Your message is ready to send.';
  contactForm.reset();
}

window.addEventListener('load', () => {
  setTimeout(() => loadingOverlay.classList.add('hidden'), 700);
});

window.addEventListener('scroll', handleScroll);

themeToggle.addEventListener('click', toggleTheme);
menuToggle.addEventListener('click', toggleMenu);
window.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) {
    navLinks.classList.remove('open');
  }
});

bankSearch.addEventListener('input', filterBanks);
contactForm.addEventListener('submit', handleContactSubmit);

const prevButton = document.querySelector('.carousel-btn.prev');
const nextButton = document.querySelector('.carousel-btn.next');
prevButton.addEventListener('click', () => {
  cycleTestimonials(-1);
  startCarousel();
});
nextButton.addEventListener('click', () => {
  cycleTestimonials(1);
  startCarousel();
});

testimonials.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
  dot.addEventListener('click', () => {
    testimonialIndex = index;
    renderTestimonials();
    startCarousel();
  });
  carouselDots.appendChild(dot);
});

initializeTheme();
revealOnScroll();
animateCounters();
renderTestimonials();
startCarousel();
handleScroll();
