/* ============================================================
   Clínicas Privadas del Perú — Script Principal
   main.js
   ============================================================ */

/* ── FORMULARIO DE CITA ── */
function solicitarCita() {
    const nombre      = document.getElementById('nombre').value.trim();
    const dni         = document.getElementById('dni').value.trim();
    const telefono    = document.getElementById('telefono').value.trim();
    const correo      = document.getElementById('correo').value.trim();
    const especialidad = document.getElementById('especialidad').value;
    const fecha       = document.getElementById('fecha').value;

    if (!nombre || !dni || !telefono || !correo || !especialidad || !fecha) {
        mostrarToast('⚠️ Por favor, complete todos los campos del formulario.', 'error');
        return;
    }

    if (!/^\d{8}$/.test(dni)) {
        mostrarToast('⚠️ El DNI debe tener exactamente 8 dígitos.', 'error');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        mostrarToast('⚠️ Ingrese un correo electrónico válido.', 'error');
        return;
    }

    // Simular envío exitoso
    mostrarToast('✅ Solicitud enviada. Le confirmaremos su cita a ' + correo, 'success');

    // Limpiar formulario tras envío
    document.getElementById('nombre').value      = '';
    document.getElementById('dni').value         = '';
    document.getElementById('telefono').value    = '';
    document.getElementById('correo').value      = '';
    document.getElementById('especialidad').value = '';
    document.getElementById('fecha').value       = '';
}

/* ── TOAST DE NOTIFICACIÓN ── */
function mostrarToast(mensaje, tipo) {
    let toast = document.getElementById('toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }

    toast.textContent = mensaje;
    toast.style.background = tipo === 'error' ? '#a01840' : '#1a7a3c';
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

/* ── HEADER: SOMBRA AL HACER SCROLL ── */
function initScrollHeader() {
    const header = document.querySelector('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
        }
    });
}

/* ── NAVEGACIÓN ACTIVA AL HACER SCROLL ── */
function initActiveNav() {
    const secciones = document.querySelectorAll('section[id], div[id]');
    const navLinks  = document.querySelectorAll('nav a[href^="#"]');

    if (!secciones.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('nav-active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('nav-active');
                    }
                });
            }
        });
    }, { rootMargin: '-30% 0px -60% 0px' });

    secciones.forEach(sec => observer.observe(sec));
}

/* ── ANIMACIÓN DE ENTRADA (FADE-IN AL SCROLL) ── */
function initFadeIn() {
    const elementos = document.querySelectorAll(
        '.service-card, .doctor-card, .news-card, .contact-item, .stat-card'
    );

    if (!elementos.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Escalonado suave
                setTimeout(() => {
                    entry.target.style.opacity    = '1';
                    entry.target.style.transform  = 'translateY(0)';
                }, i * 60);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elementos.forEach(el => {
        el.style.opacity   = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        observer.observe(el);
    });
}

/* ── SMOOTH SCROLL PARA ANCLAS ── */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href   = this.getAttribute('href');
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const offset = 70; // alto del header sticky
            const top    = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
}

/* ── FECHA MÍNIMA EN EL INPUT DATE (hoy) ── */
function initFechaMinima() {
    const inputFecha = document.getElementById('fecha');
    if (!inputFecha) return;

    const hoy = new Date().toISOString().split('T')[0];
    inputFecha.setAttribute('min', hoy);
}

/* ── INICIALIZACIÓN GLOBAL ── */
document.addEventListener('DOMContentLoaded', () => {
    initScrollHeader();
    initActiveNav();
    initFadeIn();
    initSmoothScroll();
    initFechaMinima();
});
