// ===========================
// Denny Jovan Wijaya — Portfolio Scripts
// ===========================

document.addEventListener('DOMContentLoaded', () => {

    // ---- Scroll Reveal Animation ----
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.hidden, .stagger-children').forEach((el) => {
        observer.observe(el);
    });

    // ---- Navbar Scroll Effect ----
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // ---- Active Nav Link Highlight ----
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function updateActiveLink() {
        const scrollY = window.scrollY + 120;
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    // ---- Hamburger Mobile Menu ----
    const hamburger = document.getElementById('hamburger');
    const navLinksEl = document.getElementById('navLinks');
    const mobileOverlay = document.getElementById('mobileOverlay');

    function toggleMenu() {
        hamburger.classList.toggle('active');
        navLinksEl.classList.toggle('open');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = navLinksEl.classList.contains('open') ? 'hidden' : '';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navLinksEl.classList.remove('open');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleMenu);
    mobileOverlay.addEventListener('click', closeMenu);

    // Close menu when a nav link is clicked
    navLinksEl.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    // ---- Smooth Scrolling ----
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---- Typing Effect ----
    const roles = [
        'Mahasiswa Sistem Informasi',
        'Web Developer',
        'UI/UX Designer',
        'Ketua Umum HIPMI PT',
        'AI & ML Enthusiast'
    ];

    const typedTextEl = document.querySelector('.typed-text');
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;

    function typeRole() {
        const currentRole = roles[roleIndex];

        if (!isDeleting) {
            typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentRole.length) {
                isDeleting = true;
                typingDelay = 2000; // Pause before deleting
            } else {
                typingDelay = 70 + Math.random() * 60;
            }
        } else {
            typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingDelay = 400; // Pause before typing next
            } else {
                typingDelay = 35;
            }
        }

        setTimeout(typeRole, typingDelay);
    }

    // Start typing after a short delay
    setTimeout(typeRole, 800);

    // ---- Experience Tabs ----
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Update active button
            tabBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            // Update active content
            tabContents.forEach((content) => {
                content.classList.remove('active');
                if (content.id === `tab-${targetTab}`) {
                    content.classList.add('active');
                }
            });
        });
    });

    // ---- Parallax Blobs on Mouse Move ----
    let rafId = null;

    document.addEventListener('mousemove', (e) => {
        if (rafId) return;

        rafId = requestAnimationFrame(() => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            const blobs = document.querySelectorAll('.blob');
            blobs.forEach((blob, index) => {
                const speed = (index + 1) * 15;
                const xOffset = (x - 0.5) * speed;
                const yOffset = (y - 0.5) * speed;
                blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });

            rafId = null;
        });
    });

    // ---- Keyboard Accessibility: Enter key on cards ----
    document.querySelectorAll('.contact-card').forEach((card) => {
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

});
