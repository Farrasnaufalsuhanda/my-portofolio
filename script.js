document.addEventListener('DOMContentLoaded', () => {

    // ===== Preloader Logic =====
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
        }, 500);
    });

    // ===== Custom Cursor Logic =====
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    window.addEventListener('mousemove', (e) => {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        cursorOutline.style.left = `${e.clientX}px`;
        cursorOutline.style.top = `${e.clientY}px`;
    });
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .hamburger');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseover', () => cursorOutline.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });

    // ===== PENTING: Definisikan elemen scroll utama kita =====
    const scrollContainer = document.querySelector('.content-wrapper');

    // ===== Hamburger Menu Logic =====
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // ===== Scroll Reveal Animation Logic =====
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        root: null, // Tetap null agar relatif terhadap viewport
        threshold: 0.1
    });
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => scrollObserver.observe(el));

    // ===== Active Navigation Link on Scroll Logic =====
    const sections = document.querySelectorAll('main > section[id], footer[id]');
    const navLi = document.querySelectorAll('.nav-links li a');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLi.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-links li a[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, {
        root: scrollContainer, // Gunakan wrapper sebagai root
        rootMargin: '-40% 0px -60% 0px'
    });
    sections.forEach(section => navObserver.observe(section));

    // ===== Back to Top Button Logic =====
    const backToTopButton = document.querySelector('.back-to-top-btn');
    scrollContainer.addEventListener('scroll', () => {
        if (scrollContainer.scrollTop > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== Copy Email to Clipboard Logic =====
    const copyEmailBtn = document.querySelector('#copy-email-btn');
    const originalEmailText = copyEmailBtn.textContent;
    const emailToCopy = 'farrasnaufalsuhanda14@gmail.com';

    copyEmailBtn.addEventListener('click', () => {
        // Gunakan navigator.clipboard API modern untuk menyalin teks
        navigator.clipboard.writeText(emailToCopy).then(() => {
            // Berikan feedback visual kepada pengguna
            copyEmailBtn.textContent = 'Email Copied to Clipboard!';
            
            // Kembalikan ke teks semula setelah beberapa detik
            setTimeout(() => {
                copyEmailBtn.textContent = originalEmailText;
            }, 2000); // 2000 milidetik = 2 detik
        }).catch(err => {
            console.error('Failed to copy email: ', err);
            // Fallback jika API gagal
            copyEmailBtn.textContent = 'Could not copy email.';
             setTimeout(() => {
                copyEmailBtn.textContent = originalEmailText;
            }, 2000);
        });
    });

    // ===== Inisialisasi Library Eksternal =====
    particlesJS("particles-js", {
        "particles": { "number": { "value": 60, "density": { "enable": true, "value_area": 800 } }, "color": { "value": "#ffffff" }, "shape": { "type": "circle" }, "opacity": { "value": 0.5, "random": false }, "size": { "value": 3, "random": true }, "line_linked": { "enable": true, "distance": 150, "color": "#ffffff", "opacity": 0.4, "width": 1 }, "move": { "enable": true, "speed": 2, "direction": "none", "out_mode": "out" } },
        "interactivity": { "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": true, "mode": "push" } }, "modes": { "repulse": { "distance": 100 }, "push": { "particles_nb": 4 } } },
        "retina_detect": true
    });
VanillaTilt.init(document.querySelectorAll(".project-card"), {
    max: 8,                     // Kurangi maksimal kemiringan agar lebih subtle
    speed: 1000,                  // Perlambat kecepatan transisi agar lebih halus
    glare: true,                  // Tetap ada efek kilau
    "max-glare": 0.2,             // Kurangi intensitas kilau
    perspective: 1500,            // Tingkatkan perspektif
    easing: "cubic-bezier(.03,.98,.52,.99)" // Kurva easing agar gerakan terasa natural
});

});