// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    // Active nav link on scroll
    let current = '';
    document.querySelectorAll('section, .hero').forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinksEl.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
});
navLinksEl.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        navLinksEl.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
});

// ===== RIPPLE EFFECT =====
document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
    });
});

// ===== CART =====
let cart = [];
const cartBadge = document.getElementById('cartBadge');

function addToCart(btn, name, price) {
    const existing = cart.find(i => i.name === name);
    if (existing) existing.qty++;
    else cart.push({ name, price, qty: 1 });
    cartBadge.textContent = cart.reduce((a, i) => a + i.qty, 0);
    cartBadge.style.transform = 'scale(1.5)';
    setTimeout(() => cartBadge.style.transform = '', 300);
    showToast(`🌿 ${name} added to cart!`);
    // Button feedback
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
    btn.style.background = 'linear-gradient(135deg,#1a6b3c,#2e8b57)';
    setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
    }, 1500);
}

// ===== TOAST =====
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    const msg = document.getElementById('newsletterMsg');
    msg.textContent = `✅ You're subscribed with ${email}! Welcome to the green family 🌿`;
    document.getElementById('newsletterEmail').value = '';
}

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, i * 80);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-right').forEach(el => observer.observe(el));

// ===== PARALLAX HERO =====
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
    if (heroImg) {
        const scrollY = window.scrollY;
        heroImg.style.transform = `translateY(${scrollY * 0.06}px)`;
    }
});

// ===== SMOOTH HOVER GLOW on CARDS =====
document.querySelectorAll('.plant-card, .bs-card, .testi-card').forEach(card => {
    card.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        this.style.setProperty('--glow-x', x + '%');
        this.style.setProperty('--glow-y', y + '%');
        this.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(46,139,87,0.18), rgba(15,61,46,0.45) 60%)`;
    });
    card.addEventListener('mouseleave', function () {
        this.style.background = '';
    });
});

// ===== SEARCH BUTTON PLACEHOLDER =====
document.getElementById('searchBtn').addEventListener('click', () => {
    showToast('🔍 Search coming soon!');
});

// ===== DYNAMIC YEAR =====
const yearEl = document.querySelector('.footer-bottom p');
if (yearEl) {
    yearEl.textContent = yearEl.textContent.replace('2026', new Date().getFullYear());
}
