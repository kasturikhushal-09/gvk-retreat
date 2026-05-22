// ==========================================================================
// GVK's Luxury Retreat — Warm Editorial Boutique Interactive Logic
// ==========================================================================

// ===== 1. Entrance Page Loader Dismiss =====
const entranceLoader = document.getElementById('entranceLoader');
window.addEventListener('load', () => {
  setTimeout(() => {
    if (entranceLoader) {
      entranceLoader.classList.add('fade-out');
      setTimeout(() => {
        entranceLoader.style.display = 'none';
      }, 800);
    }
  }, 600);
});

// ===== 2. Scroll Progress Tracker & Back-to-Top Toggle =====
const scrollProgress = document.getElementById('scrollProgress');
const backToTopBtn = document.getElementById('backToTop');
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  // Navbar scroll class
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  // Scroll Progress Bar
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (totalHeight > 0 && scrollProgress) {
    const progress = (window.scrollY / totalHeight) * 100;
    scrollProgress.style.width = `${progress}%`;
  }

  // Back-to-Top visibility
  if (backToTopBtn) {
    backToTopBtn.classList.toggle('show', window.scrollY > 500);
  }
});

// Back-to-Top click
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== 3. Mobile Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ===== 4. Reveal on Scroll (IntersectionObserver) =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// Gallery-specific reveal with side transitions
const galleryRevealItems = document.querySelectorAll('.gallery .gallery-item.reveal');
galleryRevealItems.forEach((item, index) => {
  const direction = index % 2 === 0 ? 'from-left' : 'from-right';
  item.classList.add(direction);
  item.style.transitionDelay = `${index * 120}ms`;
  console.log(`Gallery item ${index}: ${direction} with delay ${index * 120}ms`);
});

// ===== 5. Gallery Filter System =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hidden');
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
      } else {
        item.classList.add('hidden');
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
      }
    });
  });
});

// ===== 6. Gallery Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (img && lightbox && lightboxImg) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
    }
  });
});

function closeLightbox() {
  if (lightbox) {
    lightbox.classList.remove('active');
  }
}

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

// ===== 7. Dynamic Booking Calculator =====
const calcNights = document.getElementById('calcNights');
const calcGuests = document.getElementById('calcGuests');
const calcSeason = document.getElementById('calcSeason');
const calcNightsDisplay = document.getElementById('calcNightsDisplay');
const calcBasePrice = document.getElementById('calcBasePrice');
const calcDiscount = document.getElementById('calcDiscount');
const calcTotalPrice = document.getElementById('calcTotalPrice');

const RATE_MAP = { weekday: 3500, weekend: 4000, peak: 5000 };
const CLEANING_FEE = 1200;
const DISCOUNT_RATE = 0.10;

function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

function animateValue(element, start, end, duration) {
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - (1 - progress) * (1 - progress);
    const current = Math.round(start + (end - start) * eased);
    element.textContent = formatINR(current);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function updateCalculator() {
  if (!calcNights || !calcGuests || !calcSeason) return;

  const nights = parseInt(calcNights.value) || 1;
  const guests = parseInt(calcGuests.value) || 1;
  const season = calcSeason.value;
  const rate = RATE_MAP[season] || 4000;

  const basePrice = nights * rate;
  const subtotal = basePrice + CLEANING_FEE;
  const discount = Math.round(subtotal * DISCOUNT_RATE);
  const total = subtotal - discount;

  // Update displays
  if (calcNightsDisplay) calcNightsDisplay.textContent = nights;

  if (calcBasePrice) {
    const prevBase = parseInt(calcBasePrice.textContent.replace(/[₹,]/g, '')) || 0;
    animateValue(calcBasePrice, prevBase, basePrice, 400);
  }
  if (calcDiscount) {
    calcDiscount.textContent = '-' + formatINR(discount);
  }
  if (calcTotalPrice) {
    const prevTotal = parseInt(calcTotalPrice.textContent.replace(/[₹,]/g, '')) || 0;
    animateValue(calcTotalPrice, prevTotal, total, 400);
  }

  // Dynamically update all Airbnb booking links with guest parameter
  const bookingLinks = document.querySelectorAll('a[href*="airbnb.com/rooms"]');
  bookingLinks.forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set('guests', guests);
    link.href = url.toString();
  });
}

if (calcNights) calcNights.addEventListener('input', updateCalculator);
if (calcGuests) calcGuests.addEventListener('input', updateCalculator);
if (calcSeason) calcSeason.addEventListener('change', updateCalculator);

// ===== 8. Testimonial Carousel =====
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (track && dotsContainer) {
  const cards = track.querySelectorAll('.testimonial-card');
  let currentSlide = 0;
  const totalSlides = cards.length;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('carousel-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlide === 0 ? totalSlides - 1 : currentSlide - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
    });
  }

  // Autoplay
  let autoPlay = setInterval(() => {
    goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
  }, 5000);

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => {
      goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
    }, 5000);
  });
}

// ===== 9. Experience Card Travel Drawer =====
const guideDrawer = document.getElementById('guideDrawer');
const drawerClose = document.getElementById('drawerClose');
const drawerBody = document.getElementById('drawerBody');

const GUIDE_CONTENT = {
  imagicaa: `
    <h3>🎡 Adlabs Imagicaa</h3>
    <p><strong>Distance:</strong> 15 min drive (9.5 km)</p>
    <p>India's favourite theme & water park loaded with thrilling rides, snow world, and live entertainment for all ages.</p>
    <h4 style="margin-top:20px; font-family: var(--font-heading);">Insider Tips</h4>
    <ul>
      <li>Book tickets online in advance for up to 20% savings</li>
      <li>Visit on weekdays to avoid long queues</li>
      <li>Carry swimwear for the Water Kingdom section</li>
      <li>The Snow Kingdom is a must-visit, especially for kids</li>
      <li>Food courts are available, but outside snacks can save budget</li>
    </ul>
    <a href="https://maps.google.com/?q=Adlabs+Imagicaa" target="_blank" rel="noopener">📍 Open in Google Maps →</a>
  `,
  lonavala: `
    <h3>⛰️ Lonavala & Khandala</h3>
    <p><strong>Distance:</strong> 25–30 km via Mumbai-Pune Expressway</p>
    <p>Iconic hill stations featuring stunning waterfalls, panoramic viewpoints, ancient caves, and the famous chikki market.</p>
    <h4 style="margin-top:20px; font-family: var(--font-heading);">Insider Tips</h4>
    <ul>
      <li>Visit during monsoon (June–Sept) for the best waterfall views</li>
      <li>Tiger's Leap and Bhushi Dam are must-see attractions</li>
      <li>Try local chikki (nut brittle) from roadside stalls</li>
      <li>Karla and Bhaja caves offer incredible ancient Buddhist architecture</li>
      <li>Rajmachi Fort trek is ideal for adventure seekers</li>
    </ul>
    <a href="https://maps.google.com/?q=Lonavala" target="_blank" rel="noopener">📍 Open in Google Maps →</a>
  `,
  temple: `
    <h3>🛕 Ashtavinayak Temples</h3>
    <p><strong>Nearest Temples:</strong> Pali Ballaleshwar (15 km) & Mahad Varad Vinayak (21 km)</p>
    <p>Visit two of the eight sacred Ganpati temples — an important pilgrimage circuit in Maharashtra.</p>
    <h4 style="margin-top:20px; font-family: var(--font-heading);">Insider Tips</h4>
    <ul>
      <li>Visit early morning (6–8 AM) for peaceful darshan with smaller crowds</li>
      <li>Dress modestly and respectfully for temple visits</li>
      <li>Pali Ballaleshwar temple has a unique east-facing idol</li>
      <li>Mahad Varad Vinayak is considered the most auspicious in the circuit</li>
      <li>Both temples have prasad and local shops nearby</li>
    </ul>
    <a href="https://maps.google.com/?q=Ballaleshwar+Temple+Pali" target="_blank" rel="noopener">📍 Open in Google Maps →</a>
  `,
  mountain: `
    <h3>🏔️ Mountain Trails & Sunrise</h3>
    <p><strong>Distance:</strong> Right at your doorstep</p>
    <p>Wake up to misty mornings. Walk surrounding mountain trails and explore the majestic Western Ghats foothills.</p>
    <h4 style="margin-top:20px; font-family: var(--font-heading);">Insider Tips</h4>
    <ul>
      <li>Catch the sunrise from the building terrace — it's magical!</li>
      <li>Early morning walks around the complex offer stunning valley views</li>
      <li>Carry water and wear sturdy shoes if trekking nearby trails</li>
      <li>The monsoon season turns everything lush green — best photography weather</li>
      <li>Ask Gopi for recommended local trail routes</li>
    </ul>
    <a href="https://maps.google.com/?q=Western+Ghats+Raigad" target="_blank" rel="noopener">📍 Open in Google Maps →</a>
  `
};

document.querySelectorAll('.experience-card').forEach(card => {
  card.addEventListener('click', () => {
    const expKey = card.dataset.exp;
    if (GUIDE_CONTENT[expKey] && drawerBody && guideDrawer) {
      drawerBody.innerHTML = GUIDE_CONTENT[expKey];
      guideDrawer.classList.add('active');
    }
  });
});

function closeDrawer() {
  if (guideDrawer) guideDrawer.classList.remove('active');
}

if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
if (guideDrawer) {
  guideDrawer.addEventListener('click', (e) => {
    if (e.target === guideDrawer) closeDrawer();
  });
}

// ===== 10. Toast Notifications =====
const TOAST_MESSAGES = [
  '🏔️ New booking confirmed near you!',
  '⭐ This property has a 5.0 rating',
  '🏊 Pool access included with your stay',
  '📱 Self check-in available — no waiting!',
  '🎡 15 minutes from Adlabs Imagicaa',
  '🚗 Free parking included for all guests'
];

let currentToastIndex = 0;
let activeToast = null;

function showToastNotification() {
  // Remove existing toast
  if (activeToast) {
    activeToast.remove();
    activeToast = null;
  }

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = `
    <p>${TOAST_MESSAGES[currentToastIndex]}</p>
    <button class="toast-close" aria-label="Dismiss">&times;</button>
  `;

  document.body.appendChild(toast);
  activeToast = toast;

  // Close button
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.classList.add('fade-out');
    setTimeout(() => {
      toast.remove();
      activeToast = null;
    }, 600);
  });

  // Auto-hide after 7 seconds
  setTimeout(() => {
    if (activeToast === toast) {
      toast.classList.add('fade-out');
      setTimeout(() => {
        toast.remove();
        if (activeToast === toast) activeToast = null;
      }, 600);
    }
  }, 7000);

  currentToastIndex = (currentToastIndex + 1) % TOAST_MESSAGES.length;
}

// Start toast cycle after entrance loader
setTimeout(() => {
  showToastNotification();
  setInterval(showToastNotification, 24000);
}, 8000);

// ===== 11. Smooth Anchor Link Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== 12. Animated Stats Counter (Intersection Observer) =====
const counterNumbers = document.querySelectorAll('.counter-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const duration = 2000;
      const start = performance.now();
      const isFloat = el.dataset.target.includes('.');

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - (1 - progress) * (1 - progress);

        if (isFloat) {
          el.textContent = (target * eased).toFixed(1);
        } else {
          el.textContent = Math.round(target * eased);
        }

        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counterNumbers.forEach(el => counterObserver.observe(el));

// ===== 13. FAQ Accordion Panels =====
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isActive = item.classList.contains('active');

    // Close all siblings
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

    // Toggle clicked
    if (!isActive) item.classList.add('active');
  });
});

// ===== 14. Escape Key Handlers =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeDrawer();
  }
});
