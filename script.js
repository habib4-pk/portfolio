// =========================================================
// HEADER SCROLL EFFECT
// =========================================================
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// =========================================================
// MOBILE NAVIGATION TOGGLE
// =========================================================
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('nav-active');
});

const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      navLinks.classList.remove('nav-active');
    }
  });
});

// =========================================================
// ACTIVE SECTION LINK HIGHLIGHT
// =========================================================
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= (sectionTop - 250)) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${current}`) {
      item.classList.add('active');
    }
  });
});

// =========================================================
// INTERSECTION OBSERVER FOR SCROLL REVEAL
// =========================================================
const revealElements = document.querySelectorAll('.reveal');
const revealOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('active');
    observer.unobserve(entry.target);
  });
}, revealOptions);

revealElements.forEach(el => {
  revealOnScroll.observe(el);
});

// =========================================================
// 3D TILT EFFECT FOR HERO CARD
// =========================================================
const tiltCard = document.getElementById('tiltCard');

document.addEventListener('mousemove', (e) => {
  if (window.innerWidth < 992) return; // Disable on mobile

  const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
  const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

  tiltCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

document.addEventListener('mouseleave', () => {
  tiltCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
});

// =========================================================
// RESUME DOWNLOAD
// =========================================================
// EDIT: put your actual resume PDF in this same folder, named
// "resume.pdf" (or change the filename below to match it).
const downloadResumeBtn = document.getElementById('downloadResumeBtn');

downloadResumeBtn.addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = 'resume.pdf';                  // <-- EDIT if your file has a different name
  link.download = 'Habib-Ullah-Resume.pdf';  // <-- name shown to the visitor when saved
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// =========================================================
// CONTACT FORM — FORMSPREE
// =========================================================
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mqeorjlg";

const contactForm = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = new FormData(contactForm);
  sendBtn.disabled = true;
  sendBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      formStatus.textContent = "Message sent! Habib will get back to you soon.";
      formStatus.className = 'form-status success';
      contactForm.reset();
    } else {
      throw new Error('Request failed');
    }
  } catch (err) {
    formStatus.textContent = "Something went wrong. Please try again or email me directly.";
    formStatus.className = 'form-status error';
  } finally {
    sendBtn.disabled = false;
    sendBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
  }
});

// =========================================================
// THEME TOGGLE
// =========================================================
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
  document.documentElement.setAttribute('data-theme', currentTheme);
  if (currentTheme === 'light') {
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
  }
}

themeToggleBtn.addEventListener('click', () => {
  let theme = document.documentElement.getAttribute('data-theme');
  if (theme === 'light') {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
  }
});
