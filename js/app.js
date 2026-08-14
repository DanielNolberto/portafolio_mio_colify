// --- Elementos del DOM ---
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlElement = document.documentElement;
const langToggleBtn = document.getElementById('lang-toggle');
const scrollProgress = document.getElementById('scroll-progress');
const reveals = document.querySelectorAll('.reveal');
const navLinks = document.querySelectorAll('.nav-link');

// --- Estado ---
let isDark = true;
let currentLang = 'es';

// --- Diccionario de Traducciones ---
const translations = {
    es: {
        "nav-home": "Inicio", "nav-about": "Acerca", "nav-skills": "Skills", "nav-projects": "Proyectos", "nav-contact": "Contacto",
        "hero-greeting": "> Iniciando sistema...",
        "hero-title": "// Desarrollador Junior & Especialista en Automatización",
        "hero-desc": "/* Apasionado por el desarrollo de soluciones innovadoras, enfocándome en automatizar y optimizar procesos industriales. */",
        "hero-btn-projects": "ejecutar(proyectos)", "hero-btn-contact": "contactar()",
        "photo-placeholder": '&lt;img src="tu-foto.jpg" /&gt;',
        "about-title": "Acerca de Mí",
        "about-p1": "Soy un Desarrollador de Software enfocado en aplicar metodologías y lenguajes clave para automatizar y optimizar procesos industriales, garantizando la mejora de la eficiencia operativa.",
        "about-p2": "Mi objetivo es construir soluciones sólidas que resuelvan problemas reales, combinando el desarrollo de software con la comprensión de infraestructuras y procesos.",
        "edu-degree": "Técnico en Desarrollo de Software", "edu-uni": "Universidad Tecnológica del Norte de Coahuila",
        "cert-title": "Certificaciones", "skills-title": "Habilidades Técnicas", "exp-title": "Experiencia y Proyectos",
        "p1-title": "Farmacias Vida - Finanzas y Reportes", "p1-desc": "Desarrollo de un sistema para la visualización y gestión integral de las finanzas de la farmacia. Incluye la generación automatizada de reportes detallados en formato Excel.",
        "p2-title": "Farmacias Vida - Sistema de Turnos", "p2-desc": "Aplicación web moderna para la gestión eficiente de pacientes y filas de espera en la recepción. Arquitectura robusta e interfaz reactiva.",
        "exp1-title": "Constellation Brands", "exp1-desc": "Lideré el desarrollo de la aplicación móvil 'Instructivos Brew' para centralizar capacitaciones e instructivos en Limpieza Especializada.",
        "contact-desc": "¿Tienes alguna oportunidad en mente? Envía un request o contáctame por mis redes.",
        "form-name": "Nombre", "form-email": "Correo", "form-message": "Mensaje", "form-btn": "Enviar Mensaje",
        "footer-copy": 'return "© 2026 Daniel Nolberto. Todos los derechos reservados.";', "footer-built": "Status: Online | AWS + Coolify"
    },
    en: {
        "nav-home": "Home", "nav-about": "About", "nav-skills": "Skills", "nav-projects": "Projects", "nav-contact": "Contact",
        "hero-greeting": "> System booting...",
        "hero-title": "// Junior Developer & Automation Specialist",
        "hero-desc": "/* Passionate about developing innovative solutions, focusing on automating and optimizing industrial processes. */",
        "hero-btn-projects": "execute(projects)", "hero-btn-contact": "contact()",
        "photo-placeholder": '&lt;img src="your-photo.jpg" /&gt;',
        "about-title": "About Me",
        "about-p1": "I am a Software Developer focused on applying key methodologies and languages to automate and optimize industrial processes, ensuring the improvement of operational efficiency.",
        "about-p2": "My goal is to build robust solutions that solve real-world problems, combining software development with an understanding of infrastructure and processes.",
        "edu-degree": "Technical Degree in Software Development", "edu-uni": "Technological University of Northern Coahuila",
        "cert-title": "Certifications", "skills-title": "Technical Skills", "exp-title": "Experience & Projects",
        "p1-title": "Farmacias Vida - Finance & Reports", "p1-desc": "Development of a comprehensive visualization and management system for pharmacy finances. It includes the automated generation of detailed Excel reports.",
        "p2-title": "Farmacias Vida - Queue System", "p2-desc": "Modern web application for efficient management of patients and waiting lines at the reception. Robust architecture and reactive interface.",
        "exp1-title": "Constellation Brands", "exp1-desc": "Led the development of the 'Instructivos Brew' mobile app to centralize training and instructional materials in Specialized Cleaning.",
        "contact-desc": "Do you have an opportunity in mind? Send a request or reach out via my networks.",
        "form-name": "Name", "form-email": "Email", "form-message": "Message", "form-btn": "Send Message",
        "footer-copy": 'return "© 2026 Daniel Nolberto. All rights reserved.";', "footer-built": "Status: Online | AWS + Coolify"
    }
};

// --- Lógica del Tema (Dark/Light) ---
themeToggleBtn.addEventListener('click', () => {
    isDark = !isDark;
    if (isDark) {
        htmlElement.classList.add('dark');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        htmlElement.classList.remove('dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
});

// --- Traducción Dinámica ---
langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    langToggleBtn.textContent = currentLang === 'es' ? 'EN' : 'ES';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.innerHTML = translations[currentLang][key];
        }
    });

    // Cambiar placeholders del form al traducir
    document.querySelector('input[type="text"]').placeholder = currentLang === 'es' ? 'Ingresa tu nombre' : 'Enter your name';
    document.querySelector('input[type="email"]').placeholder = currentLang === 'es' ? 'correo@ejemplo.com' : 'email@example.com';
    document.querySelector('textarea').placeholder = currentLang === 'es' ? 'Escribe tu mensaje aquí...' : 'Write your message here...';

    // Resetear tipeo al cambiar idioma
    typeWriterEffect();
});

// --- Animaciones de Scroll (Reveal) ---
const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach(reveal => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger initial

// --- Scroll Progress Bar & Active Nav ---
window.addEventListener('scroll', () => {
    // Barra de progreso
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';

    // Navegación Activa
    let current = '';
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active-nav');
        if (link.getAttribute('href').includes(current) && current !== '') {
            link.classList.add('active-nav');
        }
    });
});

// --- Typewriter Effect para el Hero ---
const heroNameElement = document.getElementById('hero-name-type');
const typeWriterEffect = () => {
    const text = '"Daniel Nolberto"';
    heroNameElement.textContent = '';
    let i = 0;
    const type = () => {
        if (i < text.length) {
            heroNameElement.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    };
    setTimeout(type, 500); // Retraso inicial
};
document.addEventListener('DOMContentLoaded', typeWriterEffect);
