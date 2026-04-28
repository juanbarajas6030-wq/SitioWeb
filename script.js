/* =========================================================
           Gestión de Menú Móvil
           ========================================================= */
const mobileMenu = document.getElementById('mobile-menu');
const navControls = document.getElementById('nav-controls');
const links = document.querySelectorAll('.nav-links li a');

mobileMenu.addEventListener('click', () => {
    navControls.classList.toggle('active');
    const icon = mobileMenu.querySelector('i');
    if (navControls.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

links.forEach(link => {
    link.addEventListener('click', () => {
        navControls.classList.remove('active');
        mobileMenu.querySelector('i').classList.remove('fa-xmark');
        mobileMenu.querySelector('i').classList.add('fa-bars');
    });
});

/* =========================================================
   Gestión de Scroll en el Header
   ========================================================= */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/* =========================================================
   Lógica de Light/Dark Mode
   ========================================================= */
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');
const htmlElement = document.documentElement;

// Comprobar preferencia guardada
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

// Cambiar tema al hacer click
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme); // Guardar en el navegador
    updateThemeIcon(newTheme);
});

// Actualizar el icono del botón según el tema
function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun'); // Si es oscuro, mostramos el sol para invitar al claro
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon'); // Si es claro, mostramos la luna para invitar al oscuro
    }
}