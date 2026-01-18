// Mobile menu toggle
document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
    this.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Tab switching functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        
        // Update active tab button
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Show active tab content
        tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === `${tabId}-tab`) {
                content.classList.add('active');
            }
        });
    });
});

// FAQ toggle functionality
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const isActive = question.classList.contains('active');
        
        // Close all FAQ items
        faqQuestions.forEach(q => {
            q.classList.remove('active');
            q.nextElementSibling.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            question.classList.add('active');
            answer.classList.add('active');
        }
    });
});

// Activity feed data
const activities = [
    { icon: 'fas fa-rocket', text: 'Стартап <strong>FinFlow</strong> только что получил 15 отчетов по новому фичу', time: '5 минут назад' },
    { icon: 'fas fa-medal', text: 'Тестер <strong>Алексей К.</strong> повысил рейтинг до <strong>Эксперт</strong>', time: '15 минут назад' },
    { icon: 'fas fa-bug', text: 'В проекте <strong>TaskEase</strong> найдено 8 критических багов', time: '30 минут назад' },
    { icon: 'fas fa-user-plus', text: 'К платформе присоединились 23 новых тестера', time: '1 час назад' },
    { icon: 'fas fa-chart-line', text: 'Стартап <strong>HealthTrack</strong> запустил новый раунд тестирования', time: '2 часа назад' }
];

// Render activity feed
const activityFeed = document.getElementById('activityFeed');

function renderActivityFeed() {
    activityFeed.innerHTML = '';
    activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-text">${activity.text}</div>
            <div class="activity-time">${activity.time}</div>
        `;
        activityFeed.appendChild(activityItem);
    });
}

renderActivityFeed();

// Animate rating steps
const ratingSteps = document.querySelectorAll('.rating-step');
let currentStep = 0;

function animateRatingSteps() {
    ratingSteps.forEach(step => step.classList.remove('active'));
    
    ratingSteps[currentStep].classList.add('active');
    currentStep = (currentStep + 1) % ratingSteps.length;
}

// Start animation
const ratingInterval = setInterval(animateRatingSteps, 2000);

// Initialize first step as active
ratingSteps[0].classList.add('active');

// Create particle effects
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random size between 2px and 6px
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Random animation delay and duration
        const delay = Math.random() * 20;
        const duration = 15 + Math.random() * 15;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        // Random color
        const colors = [
            'rgba(99, 102, 241, 0.3)',
            'rgba(139, 92, 246, 0.3)',
            'rgba(6, 214, 160, 0.3)',
            'rgba(239, 71, 111, 0.3)'
        ];
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// CTA button handlers
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (this.textContent.includes('стартап') || this.textContent.includes('Найти тестеров') || this.textContent.includes('Начать тестирование')) {
            console.log('Перенаправляем на страницу регистрации для стартапов');
            // window.location.href = '/register/startup';
        } else if (this.textContent.includes('тестер') || this.textContent.includes('Стать тестером') || this.textContent.includes('Присоединиться бесплатно')) {
            console.log('Перенаправляем на страницу регистрации для тестеров');
            // window.location.href = '/register/tester';
        } else if (this.textContent.includes('Выбрать план')) {
            console.log('Перенаправляем на выбор тарифа');
            // window.location.href = '/pricing';
        } else if (this.textContent.includes('Войти')) {
            console.log('Перенаправляем на страницу входа');
            // window.location.href = '/login';
        } else if (this.textContent.includes('Регистрация')) {
            console.log('Перенаправляем на страницу выбора типа регистрации');
            // window.location.href = '/register';
        } else if (this.textContent.includes('Связаться с нами')) {
            console.log('Открываем форму связи');
            // openContactForm();
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const bgGrid = document.querySelector('.bg-grid');
    if (bgGrid) {
        bgGrid.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const navLinks = document.getElementById('navLinks');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    if (navLinks.classList.contains('active') && 
        !navLinks.contains(e.target) && 
        !mobileMenuBtn.contains(e.target)) {
        navLinks.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Add active class to nav links on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 150)) {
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

// Form validation example (if forms are added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Load more activities (simulated)
function loadMoreActivities() {
    const moreActivities = [
        { icon: 'fas fa-code', text: 'Разработчик <strong>Иван М.</strong> исправил 3 бага на основе фидбека', time: '3 часа назад' },
        { icon: 'fas fa-award', text: 'Стартап <strong>AppFlow</strong> получил награду за лучший UI/UX', time: '5 часов назад' }
    ];
    
    moreActivities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-text">${activity.text}</div>
            <div class="activity-time">${activity.time}</div>
        `;
        activityFeed.appendChild(activityItem);
    });
}

// Auto-refresh activity feed every 30 seconds
setInterval(() => {
    // In a real app, you would fetch new activities from an API
    // loadMoreActivities();
}, 30000);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('BetaPulse website loaded successfully!');
    
    // Add any additional initialization code here
});