/* ============================================================
   شركة الفروي للمقاولات والتصاميم الهندسية
   JavaScript الرئيسي
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ===== التحميل المسبق ===== */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => preloader.classList.add('hidden'), 800);
        });
    }

    /* ===== شريط التنقل ===== */
    const navbar   = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu  = document.getElementById('navMenu');

    if (navbar) {
        const handleScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navMenu.classList.toggle('open');
            navToggle.classList.toggle('active');
            // prevent body scroll when menu open on mobile
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close on outside tap
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('open') &&
                !navMenu.contains(e.target) &&
                !navToggle.contains(e.target)) {
                navMenu.classList.remove('open');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    /* ===== تمييز الصفحة النشطة ===== */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    /* ===== الرسوم المتحركة عند التمرير ===== */
    const aosElements = document.querySelectorAll('.aos-init');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    aosElements.forEach(el => observer.observe(el));

    /* ===== عداد الإحصاءات ===== */
    const counters = document.querySelectorAll('[data-count]');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                countObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => countObserver.observe(counter));

    function animateCounter(el) {
        const target = parseInt(el.dataset.count, 10);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current = Math.min(current + step, target);
            el.textContent = Math.floor(current).toLocaleString('ar-SA');
            if (current < target) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
    }

    /* ===== زر الصعود للأعلى ===== */
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
        }, { passive: true });
        scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    /* ===== Hero particles ===== */
    const heroParticles = document.querySelector('.hero-particles');
    if (heroParticles) {
        for (let i = 0; i < 20; i++) {
            const span = document.createElement('span');
            span.style.cssText = `
                left: ${Math.random() * 100}%;
                animation-duration: ${6 + Math.random() * 10}s;
                animation-delay: ${Math.random() * 6}s;
                width: ${1 + Math.random() * 3}px;
                height: ${1 + Math.random() * 3}px;
                opacity: ${0.3 + Math.random() * 0.7};
            `;
            heroParticles.appendChild(span);
        }
        document.querySelector('.hero')?.classList.add('loaded');
    }

    /* ===== فلتر المشاريع ===== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card[data-category]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            projectCards.forEach(card => {
                const show = filter === 'all' || card.dataset.category === filter;
                card.style.transition = 'opacity .3s ease, transform .3s ease';
                if (show) {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    card.style.display = '';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    /* ===== FAQ ===== */
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.closest('.faq-item');
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        });
    });

    /* ===== نموذج التواصل ===== */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check-circle"></i> تم الإرسال بنجاح!';
                btn.style.background = 'var(--success)';

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }

    /* ===== تمييز رابط حالي في القائمة ===== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    if (sections.length && navLinks.length) {
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(sec => {
                if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
            });
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) link.classList.add('active');
            });
        }, { passive: true });
    }

    /* ===== استماع للبحث في المدونة ===== */
    const searchForm = document.getElementById('blogSearch');
    if (searchForm) {
        searchForm.addEventListener('submit', e => {
            e.preventDefault();
            const q = searchForm.querySelector('input').value.trim();
            if (q) {
                document.querySelectorAll('.blog-card').forEach(card => {
                    const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
                    const desc  = card.querySelector('p')?.textContent.toLowerCase()  || '';
                    card.style.display = (title.includes(q.toLowerCase()) || desc.includes(q.toLowerCase()))
                        ? '' : 'none';
                });
            }
        });
    }

    /* ===== تبديل الوسوم في المدونة ===== */
    document.querySelectorAll('.category-item, .tag').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.category-item, .tag').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

});
