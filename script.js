document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS (Check if loaded)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            once: true,
            offset: 50
        });
    }

    // Mobile Menu Toggle logic
    const menuToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Icon toggle
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu when a link is clicked
        const links = document.querySelectorAll('.nav-links a');
        if (links) {
            links.forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    const icon = menuToggle.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                });
            });
        }
    }

    // Smooth Scroll
    const anchors = document.querySelectorAll('a[href^="#"]');
    if (anchors) {
        anchors.forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Scroll Effect for Header
    const glassNav = document.querySelector('.glass-nav');
    if (glassNav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                glassNav.classList.add('scrolled');
            } else {
                glassNav.classList.remove('scrolled');
            }
        });
    }

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems) {
        faqItems.forEach(item => {
            const header = item.querySelector('.faq-header');
            if (header) {
                header.addEventListener('click', () => {
                    // Close other items
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                        }
                    });

                    // Toggle current
                    item.classList.toggle('active');
                });
            }
        });
    }

    // Initialize Swiper (Check if loaded)
    if (typeof Swiper !== 'undefined') {
        var swiper = new Swiper(".mySwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
    }

    // --- Premium Motion Pack ---

    // 1. Hero Stagger Reveal (Word-Based for Mobile Safety)
    const heroTitle = document.querySelector('.massive-text');
    if (heroTitle) {
        const splitText = (node) => {
            if (node.nodeType === 3) { // Text node
                const text = node.textContent;
                const wrapper = document.createDocumentFragment();

                // Split by words first to respect wrapping
                const words = text.split(' ');

                words.forEach((word, wordIndex) => {
                    if (word.trim() === "") return;

                    const wordSpan = document.createElement('span');
                    wordSpan.className = 'word-wrapper';

                    for (let char of word) {
                        const span = document.createElement('span');
                        span.textContent = char;
                        span.className = 'reveal-char';
                        wordSpan.appendChild(span);
                    }

                    wrapper.appendChild(wordSpan);

                    // Add space after word if not the last one
                    if (wordIndex < words.length - 1 || text.endsWith(' ')) {
                        // We rely on the margin-right in .word-wrapper, 
                        // or we can add a text node space.
                        // Let's rely on margin-right: 0.25em in CSS for .word-wrapper
                    }
                });

                node.replaceWith(wrapper);
            } else if (node.nodeType === 1 && node.tagName !== 'BR') {
                // Recursively split children (like .text-accent)
                Array.from(node.childNodes).forEach(splitText);
            }
        };

        // Apply splitting
        if (heroTitle.childNodes.length > 0) {
            Array.from(heroTitle.childNodes).forEach(splitText);

            // Apply Staggered Delays
            const chars = heroTitle.querySelectorAll('.reveal-char');
            if (chars) {
                chars.forEach((char, index) => {
                    char.style.animationDelay = `${index * 0.03}s`; // 30ms stagger (no initial delay)
                });
            }
        }
    }

    // 2. 3D Tilt Effect
    const cards = document.querySelectorAll('.bento-card, .service-card-modern');
    if (cards) {
        cards.forEach(card => {
            if (!card) return;

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Calculate rotation (max 15 deg)
                const xRot = -((y - rect.height / 2) / rect.height) * 10; // Invert Y for correct feel
                const yRot = ((x - rect.width / 2) / rect.width) * 10;

                // Apply transform
                card.style.transform = `perspective(1000px) rotateX(${xRot}deg) rotateY(${yRot}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }
});
