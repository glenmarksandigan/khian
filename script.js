/* ========================================
   KHIAN PORTFOLIO — INTERACTIONS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Cursor Glow ----
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        cursorGlow.style.opacity = '0';
    });

    function animateGlow() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(animateGlow);
    }
    animateGlow();

    // ---- Navbar Scroll ----
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // ---- Mobile Menu Toggle ----
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ---- Scroll Animations (Intersection Observer) ----
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe animate-in elements
    document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));

    // Observe skill cards for bar animation
    document.querySelectorAll('.skill-card').forEach(el => observer.observe(el));

    // Observe sections for staggered animations
    document.querySelectorAll('.section').forEach(section => {
        const children = section.querySelectorAll('.skill-card, .project-card, .stat-card, .contact-card');
        children.forEach((child, index) => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(30px)';
            child.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        });

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const cards = entry.target.querySelectorAll('.skill-card, .project-card, .stat-card, .contact-card');
                    cards.forEach(card => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    });
                }
            });
        }, { threshold: 0.05 });

        sectionObserver.observe(section);
    });

    // ---- Fraud Text Easter Egg ----
    const fraudText = document.getElementById('fraudText');
    const words = ['fraud', 'dreamer', 'builder', 'learner', 'visionary', 'hustler', 'creator'];
    let wordIndex = 0;

    if (fraudText) {
        fraudText.addEventListener('click', () => {
            wordIndex = (wordIndex + 1) % words.length;
            fraudText.style.transform = 'translateY(-10px)';
            fraudText.style.opacity = '0';
            fraudText.style.transition = 'all 0.3s ease';

            setTimeout(() => {
                fraudText.textContent = words[wordIndex];
                fraudText.style.transform = 'translateY(10px)';

                setTimeout(() => {
                    fraudText.style.transform = 'translateY(0)';
                    fraudText.style.opacity = '1';
                }, 50);
            }, 300);
        });
    }

    // ---- Smooth Scroll for Anchor Links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ---- Contact Form Handler ----
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('formSubmit');
            const originalHTML = submitBtn.innerHTML;

            submitBtn.innerHTML = '<span>Message Sent! 🎉</span>';
            submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
            submitBtn.style.boxShadow = '0 4px 24px rgba(34, 197, 94, 0.3)';

            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
                contactForm.reset();
            }, 3000);
        });
    }

    // ---- Parallax on Hero Orbs ----
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const orbs = document.querySelectorAll('.hero-orb');
        orbs.forEach((orb, i) => {
            const speed = (i + 1) * 0.05;
            orb.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // ---- Active Nav Link Highlighting ----
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ---- Typing Effect for Hero (optional subtle enhancement) ----
    const heroLines = document.querySelectorAll('.hero-line');
    heroLines.forEach((line, index) => {
        line.style.opacity = '0';
        line.style.transform = 'translateY(20px)';
        line.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${0.2 + index * 0.15}s`;

        setTimeout(() => {
            line.style.opacity = '1';
            line.style.transform = 'translateY(0)';
        }, 100);
    });

    // ---- Number Counter Animation ----
    // (Currently stats are fixed symbols, but ready for dynamic numbers)

    console.log('%c🚀 Khian Portfolio loaded — It\'s all about potential, man.', 
        'color: #a855f7; font-size: 14px; font-weight: bold;');
});
