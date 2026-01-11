// Основные скрипты для нового дизайна

document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Подсветка активного раздела
    function highlightActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveSection);
    highlightActiveSection(); // Инициализация
    
    // Анимация при скролле
    function animateOnScroll() {
        const elements = document.querySelectorAll('.card, .stat-card, .tech-card, .module-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }
        });
    }
    
    // Инициализация анимации
    document.querySelectorAll('.card, .stat-card, .tech-card, .module-card').forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Инициализация
    
    // Анимация статистики
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    
    // Запуск анимации счетчиков при появлении
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.textContent);
                    animateCounter(stat, target);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        observer.observe(statsSection.parentElement);
    }
    
    // Функции для модального окна
    window.openCertificate = function(src) {
        const modal = document.getElementById('certificateModal');
        const img = document.getElementById('certificateImage');
        
        if (modal && img) {
            img.src = src;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    };
    
    window.closeCertificate = function() {
        const modal = document.getElementById('certificateModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };
    
    // Закрытие модального окна
    const modal = document.getElementById('certificateModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeCertificate();
            }
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'flex') {
                closeCertificate();
            }
        });
    }
    
    // Эффекты при наведении
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Добавление года в футер
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2025', new Date().getFullYear());
    }
    
    // Параллакс эффект для фона
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.grid-background');
        
        parallaxElements.forEach(element => {
            const rate = scrolled * -0.5;
            element.style.transform = `translate3d(0, ${rate}px, 0)`;
        });
    });
    
    // Анимация появления элементов при загрузке
    function animateElements() {
        const elements = document.querySelectorAll('.course-card, .vendor-card, .specialty-card');
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    // Запуск анимации через небольшую задержку
    setTimeout(animateElements, 300);
});
// Переключатель тем для нового дизайна

document.addEventListener('DOMContentLoaded', function() {
    // Проверка сохраненной темы
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.classList.add(`${savedTheme}-theme`);
    
    // Создание кнопки переключателя
    const themeSwitcher = document.createElement('button');
    themeSwitcher.className = 'theme-switcher';
    themeSwitcher.innerHTML = savedTheme === 'dark' 
        ? '<i class="fas fa-sun"></i>' 
        : '<i class="fas fa-moon"></i>';
    themeSwitcher.title = 'Переключить тему';
    
    // Стили для кнопки
    const switcherStyles = `
        .theme-switcher {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--bg-card);
            border: 1px solid var(--border);
            color: var(--text-primary);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            z-index: 1000;
            box-shadow: var(--shadow);
            transition: all 0.3s ease;
        }
        
        .theme-switcher:hover {
            transform: scale(1.1) rotate(30deg);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }
        
        @media (max-width: 768px) {
            .theme-switcher {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
            }
        }
    `;
    
    // Добавление стилей
    const styleSheet = document.createElement('style');
    styleSheet.textContent = switcherStyles;
    document.head.appendChild(styleSheet);
    
    // Добавление кнопки в документ
    document.body.appendChild(themeSwitcher);
    
    // Обработчик клика
    themeSwitcher.addEventListener('click', function() {
        const isDark = document.body.classList.contains('dark-theme');
        const newTheme = isDark ? 'light' : 'dark';
        
        // Плавное изменение темы
        document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
        
        // Удаляем старую тему, добавляем новую
        document.body.classList.remove('dark-theme', 'light-theme');
        document.body.classList.add(`${newTheme}-theme`);
        
        // Сохраняем в localStorage
        localStorage.setItem('theme', newTheme);
        
        // Обновляем иконку
        this.innerHTML = newTheme === 'dark' 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>';
        
        // Анимация кнопки
        this.style.transform = 'scale(1.2) rotate(180deg)';
        setTimeout(() => {
            this.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
        
        // Сбрасываем transition после анимации
        setTimeout(() => {
            document.body.style.transition = '';
        }, 500);
    });
    
    // Функция для светлой темы
    if (savedTheme === 'light') {
        const lightThemeStyles = `
            .light-theme {
                --bg-primary: #ffffff;
                --bg-secondary: #f5f7fa;
                --bg-card: #ffffff;
                --bg-hover: #f0f2f5;
                
                --text-primary: #1a1a2e;
                --text-secondary: #4a5568;
                --text-muted: #718096;
                
                --border: #e2e8f0;
                --border-light: #edf2f7;
                --shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
                --shadow-glow: 0 0 20px rgba(0, 212, 255, 0.1);
                
                --gradient-dark: linear-gradient(135deg, #f5f7fa 0%, #ffffff 100%);
            }
            
            .light-theme .header {
                background: rgba(255, 255, 255, 0.9);
                border-bottom: 1px solid var(--border);
            }
            
            .light-theme .card {
                background: var(--bg-card);
                border: 1px solid var(--border);
            }
            
            .light-theme .footer {
                background: var(--bg-secondary);
                border-top: 1px solid var(--border);
            }
            
            .light-theme .stat-card,
            .light-theme .internship-item,
            .light-theme .skill-item {
                background: var(--bg-hover);
            }
        `;
        
        const lightStyle = document.createElement('style');
        lightStyle.textContent = lightThemeStyles;
        document.head.appendChild(lightStyle);
    }
});
// Анимация появления карточек при скролле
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

document.querySelectorAll('.application-card').forEach(card => {
    observer.observe(card);
});