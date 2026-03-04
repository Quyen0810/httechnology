/**
 * HT TECHNOLOGY - Ultimate Portfolio
 * Premium JavaScript with all effects
 */

// ===== Theme Manager =====
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.themeIcon = document.getElementById('themeIcon');
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        
        this.init();
    }

    init() {
        // Apply saved theme
        this.applyTheme(this.currentTheme);
        
        // Toggle event
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
    }

    applyTheme(theme) {
        if (theme === 'light') {
            document.body.classList.add('light-mode');
            if (this.themeIcon) {
                this.themeIcon.className = 'fas fa-moon';
            }
        } else {
            document.body.classList.remove('light-mode');
            if (this.themeIcon) {
                this.themeIcon.className = 'fas fa-sun';
            }
        }
    }
}

// ===== Language Manager =====
class LanguageManager {
    constructor() {
        this.langToggle = document.getElementById('langToggle');
        this.langText = document.getElementById('langText');
        this.currentLang = localStorage.getItem('language') || 'vi';
        
        this.init();
    }

    init() {
        // Apply saved language
        this.applyLanguage(this.currentLang);
        
        // Toggle event
        if (this.langToggle) {
            this.langToggle.addEventListener('click', () => this.toggleLanguage());
        }
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'vi' ? 'en' : 'vi';
        this.applyLanguage(this.currentLang);
        localStorage.setItem('language', this.currentLang);
    }

    applyLanguage(lang) {
        // Update toggle button text
        if (this.langText) {
            this.langText.textContent = lang === 'vi' ? 'EN' : 'VI';
        }

        // Update all elements with data-lang attributes
        document.querySelectorAll('[data-lang-vi]').forEach(el => {
            const viText = el.getAttribute('data-lang-vi');
            const enText = el.getAttribute('data-lang-en');
            
            if (viText && enText) {
                el.innerHTML = lang === 'vi' ? viText : enText;
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-lang-placeholder-vi]').forEach(el => {
            const viPlaceholder = el.getAttribute('data-lang-placeholder-vi');
            const enPlaceholder = el.getAttribute('data-lang-placeholder-en');
            
            if (viPlaceholder && enPlaceholder) {
                el.placeholder = lang === 'vi' ? viPlaceholder : enPlaceholder;
            }
        });

        // Update titles
        document.querySelectorAll('[data-lang-title-vi]').forEach(el => {
            const viTitle = el.getAttribute('data-lang-title-vi');
            const enTitle = el.getAttribute('data-lang-title-en');
            
            if (viTitle && enTitle) {
                el.title = lang === 'vi' ? viTitle : enTitle;
            }
        });

        // Update page title
        document.title = lang === 'vi' 
            ? 'HT TECHNOLOGY - Đối Tác Công Nghệ Tin Cậy Của Bạn' 
            : 'HT TECHNOLOGY - Your Trusted Technology Partner';

        // Store current language for reference
        document.documentElement.lang = lang;
    }
}

// ===== Loading Screen =====
class LoadingScreen {
    constructor() {
        this.screen = document.getElementById('loadingScreen');
        this.progress = document.getElementById('loaderProgress');
        this.loaded = 0;
        this.init();
    }

    init() {
        this.simulateLoading();
    }

    simulateLoading() {
        const interval = setInterval(() => {
            this.loaded += Math.random() * 15;
            if (this.loaded >= 100) {
                this.loaded = 100;
                clearInterval(interval);
                setTimeout(() => this.hide(), 500);
            }
            this.progress.style.width = `${this.loaded}%`;
        }, 100);
    }

    hide() {
        this.screen.classList.add('hidden');
        document.body.style.overflow = '';
        // Trigger entrance animations
        setTimeout(() => {
            document.querySelectorAll('[data-animate]').forEach(el => {
                if (this.isInViewport(el)) {
                    el.classList.add('animated');
                }
            });
        }, 100);
    }

    isInViewport(el) {
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom >= 0;
    }
}

// ===== Custom Cursor =====
class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('cursor');
        this.follower = document.getElementById('cursorFollower');
        this.cursorX = 0;
        this.cursorY = 0;
        this.followerX = 0;
        this.followerY = 0;
        
        if (window.innerWidth > 1024) {
            this.init();
        }
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.cursorX = e.clientX;
            this.cursorY = e.clientY;
        });

        document.addEventListener('mousedown', () => {
            this.cursor.classList.add('click');
        });

        document.addEventListener('mouseup', () => {
            this.cursor.classList.remove('click');
        });

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, [data-magnetic], .project-card, .service-card');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                this.follower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                this.follower.classList.remove('hover');
            });
        });

        this.animate();
    }

    animate() {
        // Smooth cursor follow
        this.followerX += (this.cursorX - this.followerX) * 0.15;
        this.followerY += (this.cursorY - this.followerY) * 0.15;

        this.cursor.style.left = `${this.cursorX}px`;
        this.cursor.style.top = `${this.cursorY}px`;
        this.follower.style.left = `${this.followerX}px`;
        this.follower.style.top = `${this.followerY}px`;

        requestAnimationFrame(() => this.animate());
    }
}

// ===== Particle System =====
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;
        this.mouse = { x: null, y: null, radius: 150 };

        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.animate();

        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Mouse interaction
            if (this.mouse.x && this.mouse.y) {
                const dx = particle.x - this.mouse.x;
                const dy = particle.y - this.mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.mouse.radius) {
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    particle.x += dx * force * 0.02;
                    particle.y += dy * force * 0.02;
                }
            }

            // Boundary check
            if (particle.x < 0 || particle.x > this.canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.speedY *= -1;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(21, 90, 157, ${particle.opacity})`;
            this.ctx.fill();

            // Draw connections
            for (let j = index + 1; j < this.particles.length; j++) {
                const dx = particle.x - this.particles[j].x;
                const dy = particle.y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.strokeStyle = `rgba(21, 90, 157, ${0.1 * (1 - distance / 120)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ===== Header Effects =====
class Header {
    constructor() {
        this.header = document.getElementById('header');
        this.navToggle = document.getElementById('navToggle');
        this.mobileMenu = document.getElementById('mobileMenu');
        this.lastScroll = 0;
        
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
        
        this.navToggle.addEventListener('click', () => this.toggleMobileMenu());
        
        // Close mobile menu on link click
        document.querySelectorAll('.mobile-menu-links a').forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });
    }

    handleScroll() {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }

        // Hide/show on scroll direction
        if (currentScroll > this.lastScroll && currentScroll > 300) {
            this.header.classList.add('hidden');
        } else {
            this.header.classList.remove('hidden');
        }

        this.lastScroll = currentScroll;
    }

    toggleMobileMenu() {
        this.navToggle.classList.toggle('active');
        this.mobileMenu.classList.toggle('active');
        document.body.style.overflow = this.mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    closeMobileMenu() {
        this.navToggle.classList.remove('active');
        this.mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== Scroll Progress =====
class ScrollProgress {
    constructor() {
        this.progressBar = document.getElementById('scrollProgress');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.update());
    }

    update() {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        this.progressBar.style.width = `${progress}%`;
    }
}

// ===== Scroll Animations =====
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('[data-animate]');
        this.init();
    }

    init() {
        this.observe();
    }

    observe() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.delay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('animated');
                    }, delay);
                }
            });
        }, { threshold: 0.1 });

        this.elements.forEach(el => observer.observe(el));
    }
}

// ===== Counter Animation =====
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('[data-count]');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, { threshold: 0.5 });

        this.counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        };

        update();
    }
}

// ===== Project Loader =====
class ProjectLoader {
    constructor() {
        this.projects = [];
        this.currentIndex = 0;
        this.projectsGrid = document.getElementById('projectsGrid');
        this.noProjectsMsg = document.getElementById('noProjects');
        this.modal = document.getElementById('projectModal');
        this.modalClose = document.getElementById('modalClose');
        this.modalPrev = document.getElementById('modalPrev');
        this.modalNext = document.getElementById('modalNext');
        
        this.init();
    }

    async init() {
        this.projectsGrid.innerHTML = '<div class="loading-animation"></div>';
        await this.loadProjects();
        this.setupEventListeners();
    }

    async loadProjects() {
        const maxProjects = 50;
        
        for (let i = 1; i <= maxProjects; i++) {
            const imgPath = `img/${i}.png`;
            const infoPath = `info/${i}.txt`;
            
            const imageExists = await this.checkImageExists(imgPath);
            
            if (imageExists) {
                const info = await this.loadProjectInfo(infoPath);
                
                this.projects.push({
                    id: i,
                    image: imgPath,
                    title: info.title || `Dự án ${i}`,
                    description: info.description || 'Chưa có mô tả.',
                    category: this.getRandomCategory()
                });
            }
        }
        
        this.renderProjects();
    }

    getRandomCategory() {
        const categories = ['web', 'app', 'design'];
        return categories[Math.floor(Math.random() * categories.length)];
    }

    checkImageExists(url) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = url;
        });
    }

    async loadProjectInfo(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('File not found');
            const text = await response.text();
            return this.parseProjectInfo(text);
        } catch (error) {
            return { title: '', description: '' };
        }
    }

    parseProjectInfo(text) {
        const titleMatch = text.match(/\/\/(.+?)\/\//);
        const title = titleMatch ? titleMatch[1].trim() : '';
        let description = text;
        if (titleMatch) {
            description = text.replace(titleMatch[0], '').trim();
        }
        return { title, description };
    }

    renderProjects() {
        this.projectsGrid.innerHTML = '';
        
        if (this.projects.length === 0) {
            this.noProjectsMsg.style.display = 'block';
            return;
        }
        
        this.noProjectsMsg.style.display = 'none';
        
        this.projects.forEach((project, index) => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.dataset.category = project.category;
            card.innerHTML = `
                <img src="${project.image}" alt="${project.title}" loading="lazy">
                <div class="project-overlay">
                    <span class="project-category">${this.getCategoryName(project.category)}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-excerpt">${project.description}</p>
                    <span class="project-link">Xem chi tiết <i class="fas fa-arrow-right"></i></span>
                </div>
            `;
            
            card.addEventListener('click', () => this.openModal(index));
            
            // Stagger animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            this.projectsGrid.appendChild(card);
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    getCategoryName(category) {
        const names = {
            web: 'Website',
            app: 'Ứng dụng',
            design: 'Thiết kế'
        };
        return names[category] || 'Dự án';
    }

    openModal(index) {
        this.currentIndex = index;
        const project = this.projects[index];
        
        document.getElementById('modalImage').src = project.image;
        document.getElementById('modalImage').alt = project.title;
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalDescription').textContent = project.description;
        
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    navigateModal(direction) {
        this.currentIndex += direction;
        
        if (this.currentIndex < 0) this.currentIndex = this.projects.length - 1;
        if (this.currentIndex >= this.projects.length) this.currentIndex = 0;
        
        const project = this.projects[this.currentIndex];
        
        // Fade transition
        const modalBody = this.modal.querySelector('.modal-body');
        modalBody.style.opacity = '0';
        
        setTimeout(() => {
            document.getElementById('modalImage').src = project.image;
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            modalBody.style.opacity = '1';
        }, 200);
    }

    setupEventListeners() {
        this.modalClose.addEventListener('click', () => this.closeModal());
        this.modalPrev.addEventListener('click', () => this.navigateModal(-1));
        this.modalNext.addEventListener('click', () => this.navigateModal(1));
        
        this.modal.querySelector('.modal-backdrop').addEventListener('click', () => this.closeModal());
        
        document.addEventListener('keydown', (e) => {
            if (!this.modal.classList.contains('active')) return;
            
            if (e.key === 'Escape') this.closeModal();
            if (e.key === 'ArrowLeft') this.navigateModal(-1);
            if (e.key === 'ArrowRight') this.navigateModal(1);
        });

        // Filter tabs
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const filter = tab.dataset.filter;
                this.filterProjects(filter);
            });
        });
    }

    filterProjects(filter) {
        const cards = document.querySelectorAll('.project-card');
        
        cards.forEach((card, index) => {
            const category = card.dataset.category;
            
            if (filter === 'all' || category === filter) {
                card.style.display = '';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// ===== Testimonials Slider =====
class TestimonialsSlider {
    constructor() {
        this.slider = document.getElementById('testimonialsSlider');
        this.dots = document.getElementById('testimonialDots');
        if (!this.slider || !this.dots) return;
        
        this.cards = this.slider.querySelectorAll('.testimonial-card');
        this.dotElements = this.dots.querySelectorAll('.dot');
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        
        this.init();
    }

    init() {
        this.dotElements.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goTo(index));
        });
        
        this.startAutoPlay();
        
        // Pause on hover
        this.slider.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.slider.addEventListener('mouseleave', () => this.startAutoPlay());
    }

    goTo(index) {
        this.cards[this.currentIndex].classList.remove('active');
        this.dotElements[this.currentIndex].classList.remove('active');
        
        this.currentIndex = index;
        
        this.cards[this.currentIndex].classList.add('active');
        this.dotElements[this.currentIndex].classList.add('active');
    }

    next() {
        const nextIndex = (this.currentIndex + 1) % this.cards.length;
        this.goTo(nextIndex);
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => this.next(), 5000);
    }

    stopAutoPlay() {
        clearInterval(this.autoPlayInterval);
    }
}

// ===== Back to Top =====
class BackToTop {
    constructor() {
        this.button = document.getElementById('backToTop');
        if (!this.button) return;
        
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.toggle());
        this.button.addEventListener('click', () => this.scrollToTop());
    }

    toggle() {
        if (window.pageYOffset > 500) {
            this.button.classList.add('visible');
        } else {
            this.button.classList.remove('visible');
        }
    }

    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ===== Smooth Scroll =====
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ===== Magnetic Effect =====
class MagneticEffect {
    constructor() {
        if (window.innerWidth <= 1024) return;
        
        this.elements = document.querySelectorAll('[data-magnetic]');
        this.init();
    }

    init() {
        this.elements.forEach(el => {
            el.addEventListener('mousemove', (e) => this.handleMove(e, el));
            el.addEventListener('mouseleave', (e) => this.handleLeave(e, el));
        });
    }

    handleMove(e, el) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    }

    handleLeave(e, el) {
        el.style.transform = 'translate(0, 0)';
    }
}

// ===== Form Handler =====
class FormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        if (!this.form) return;
        
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const btn = this.form.querySelector('.btn-submit');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi...';
        btn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Đã gửi thành công!';
            btn.style.background = '#27ae60';
            
            this.form.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        }, 2000);
    }
}

// ===== Parallax Effect =====
class ParallaxEffect {
    constructor() {
        this.heroContent = document.querySelector('.hero-content');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        const scrolled = window.pageYOffset;
        
        if (this.heroContent && scrolled < window.innerHeight) {
            this.heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            this.heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    }
}

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
    // Prevent scroll during loading
    document.body.style.overflow = 'hidden';
    
    // Initialize Theme and Language first (before content loads)
    new ThemeManager();
    new LanguageManager();
    
    // Initialize all classes
    new LoadingScreen();
    new CustomCursor();
    new ParticleSystem();
    new Header();
    new ScrollProgress();
    new ScrollAnimations();
    new CounterAnimation();
    new ProjectLoader();
    new TestimonialsSlider();
    new BackToTop();
    new SmoothScroll();
    new MagneticEffect();
    new FormHandler();
    new ParallaxEffect();
});

// ===== Preload Critical Assets =====
window.addEventListener('load', () => {
    // All assets loaded
    console.log('HT TECHNOLOGY portfolio loaded successfully!');
});
