// =======================
// 🚀 AOS Animation Init
// =======================
AOS.init({
    duration: 1000,
    once: true
});

// =======================
// 🍔 Navbar Hamburger Toggle
// =======================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('open');
});

// =======================
// 🌊 Smooth Scroll
// =======================
document.querySelectorAll('a[href^="#"], .hero button').forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href') || '#about'; // default ke about jika button
        const target = document.querySelector(targetId);
        if (target) {
        e.preventDefault();
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        }
        // Tutup navbar setelah klik (mobile)
        navLinks.classList.remove('active');
        hamburger.classList.remove('open');
    });
});

// =======================
// 🌑 Navbar Shadow on Scroll
// =======================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 60) {
        navbar.style.background = 'rgba(10,10,25,0.95)';
        navbar.style.boxShadow = '0 3px 15px rgba(0,0,0,0.3)';
    } else {
        navbar.style.background = 'rgba(12,12,25,0.75)';
        navbar.style.boxShadow = 'none';
    }
});

// =======================
// 💬 Form Validation
// =======================
const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    const namePattern = /^[A-Za-z\s]+$/; // hanya huruf dan spasi
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

    // Cek field kosong
    if (name.value.trim() === '' || email.value.trim() === '' || message.value.trim() === '') {
        alert('⚠️ Please fill out all fields before submitting.');
        return;
    }

    // Cek nama mengandung angka/simbol
    if (!namePattern.test(name.value.trim())) {
        alert('❌ Name should only contain letters and spaces (no numbers or symbols).');
        name.focus();
        return;
    }

// Cek format email valid
    if (!emailPattern.test(email.value.trim())) {
        alert('📧 Please enter a valid email address (e.g., example@mail.com).');
        email.focus();
        return;
    }

    // Jika semua valid
    alert('✅ Thank you for contacting Explore Indonesia!\nWe will get back to you soon.');
    form.reset();
});

// =======================
// ✨ Ripple Effect on Buttons
// =======================
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);

        const x = e.clientX - this.getBoundingClientRect().left;
        const y = e.clientY - this.getBoundingClientRect().top;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        setTimeout(() => ripple.remove(), 600);
    });
});
