// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Animated counters
const counters = document.querySelectorAll('.count');
let counted = false;

function runCounters() {
  if (counted) return;
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current);
      }
    }, 16);
  });
  counted = true;
}

// Scroll reveal
const revealEls = document.querySelectorAll('.service-card, .plan-card, .testimonial-card, .info-item');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// Hero counter trigger
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) runCounters();
}, { threshold: 0.3 });
heroObserver.observe(document.querySelector('.hero-stats'));

// BMI Calculator
function calcBMI() {
  const h = parseFloat(document.getElementById('height').value);
  const w = parseFloat(document.getElementById('weight').value);

  if (!h || !w || h < 100 || h > 250 || w < 30 || w > 300) {
    alert('אנא הזן ערכים תקינים (גובה: 100-250 ס"מ, משקל: 30-300 ק"ג)');
    return;
  }

  const bmi = w / Math.pow(h / 100, 2);
  const bmiRounded = Math.round(bmi * 10) / 10;

  let category, tip, indicatorPos;

  if (bmi < 18.5) {
    category = 'תת משקל';
    tip = 'ה-BMI שלך מצביע על תת משקל. מומלץ להתייעץ עם תזונאי ומאמן כושר להגברת מסת שריר.';
    indicatorPos = Math.min(bmi / 18.5 * 15, 15);
  } else if (bmi < 25) {
    category = 'משקל תקין ✅';
    tip = 'כל הכבוד! ה-BMI שלך תקין. המשך לשמור על אורח חיים בריא עם פעילות גופנית ותזונה מאוזנת.';
    indicatorPos = 15 + ((bmi - 18.5) / 6.5) * 25;
  } else if (bmi < 30) {
    category = 'עודף משקל';
    tip = 'ה-BMI שלך מצביע על עודף משקל. שילוב של אימוני קרדיו ותזונה נכונה יעזרו לך להגיע ליעד.';
    indicatorPos = 40 + ((bmi - 25) / 5) * 25;
  } else {
    category = 'שמנות';
    tip = 'מומלץ מאוד להתחיל תוכנית כושר מותאמת ולהתייעץ עם רופא ותזונאי.';
    indicatorPos = Math.min(65 + ((bmi - 30) / 10) * 35, 90);
  }

  document.getElementById('bmiValue').textContent = bmiRounded;
  document.getElementById('bmiCategory').textContent = category;
  document.getElementById('bmiTip').textContent = tip;
  document.getElementById('bmiIndicator').style.right = `${100 - indicatorPos}%`;

  const result = document.getElementById('bmiResult');
  result.style.display = 'block';
}

// Allow Enter key in BMI inputs
document.getElementById('height').addEventListener('keydown', e => { if (e.key === 'Enter') calcBMI(); });
document.getElementById('weight').addEventListener('keydown', e => { if (e.key === 'Enter') calcBMI(); });

// Contact form
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'שולח...';
  btn.disabled = true;
  setTimeout(() => {
    e.target.reset();
    btn.textContent = 'שלח פנייה';
    btn.disabled = false;
    const success = document.getElementById('formSuccess');
    success.style.display = 'block';
    setTimeout(() => { success.style.display = 'none'; }, 5000);
  }, 1200);
}

// Smooth nav link scrolling (offset for fixed navbar)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
