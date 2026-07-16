// تبديل القائمة على الموبايل
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// إغلاق القائمة عند اختيار رابط
navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// إظهار/إخفاء الشريط عند التمرير (تأثير ظل)
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.style.boxShadow = '0 6px 24px rgba(0,0,0,.4)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});
