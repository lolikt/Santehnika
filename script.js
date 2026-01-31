// script.js - общие функции для всех страниц

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех функций после загрузки DOM
    initMobileMenu();
    initActiveNav();
    initSmoothScroll();
    initAnimations();
    initFormValidation();
    initHeaderScroll();
    initCatalogFilters();
    initProductCards();
});

// Мобильное меню
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            const icon = this.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                document.body.style.overflow = 'hidden';
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });
        
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    mainNav.classList.remove('active');
                    if (mobileMenuBtn.querySelector('i')) {
                        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                        document.body.style.overflow = '';
                    }
                }
            });
        });
        
        // Закрытие меню при клике вне его
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 768 && 
                mainNav.classList.contains('active') && 
                !mainNav.contains(event.target) && 
                !mobileMenuBtn.contains(event.target)) {
                mainNav.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });
    }
}

// Подсветка активной страницы в навигации
function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('nav a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Плавная прокрутка к якорям
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Проверяем, является ли ссылка якорем на текущей странице
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                
                const targetId = href;
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Закрываем мобильное меню если открыто
                    if (window.innerWidth <= 768) {
                        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                        const mainNav = document.getElementById('mainNav');
                        if (mainNav && mainNav.classList.contains('active')) {
                            mainNav.classList.remove('active');
                            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                            document.body.style.overflow = '';
                        }
                    }
                    
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Обновляем URL без перезагрузки страницы
                    history.pushState(null, null, href);
                }
            }
        });
    });
}

// Анимация элементов при прокрутке
function initAnimations() {
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.category-card, .service-card, .portfolio-item, .product-card, .contact-method');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Устанавливаем начальное состояние для анимации
    const elements = document.querySelectorAll('.category-card, .service-card, .portfolio-item, .product-card, .contact-method');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Запускаем анимацию после загрузки
    setTimeout(animateOnScroll, 100);
    
    window.addEventListener('scroll', animateOnScroll);
}

// Валидация форм
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Простая валидация
            const name = document.getElementById('name');
            const phone = document.getElementById('phone');
            const message = document.getElementById('message');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            
            let isValid = true;
            
            // Очищаем предыдущие ошибки
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
                const errorMsg = group.querySelector('.error-message');
                if (errorMsg) errorMsg.remove();
            });
            
            // Проверка имени
            if (!name || !name.value.trim()) {
                markError(name, 'Пожалуйста, введите ваше имя');
                isValid = false;
            }
            
            // Проверка телефона
            if (!phone || !phone.value.trim()) {
                markError(phone, 'Пожалуйста, введите ваш телефон');
                isValid = false;
            } else if (!/^[\d\s\-\+\(\)]{10,20}$/.test(phone.value.replace(/\s/g, ''))) {
                markError(phone, 'Пожалуйста, введите корректный номер телефона');
                isValid = false;
            }
            
            // Проверка email (если обязателен)
            if (email && email.hasAttribute('required') && !email.value.trim()) {
                markError(email, 'Пожалуйста, введите ваш email');
                isValid = false;
            } else if (email && email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                markError(email, 'Пожалуйста, введите корректный email');
                isValid = false;
            }
            
            // Проверка сообщения
            if (!message || !message.value.trim()) {
                markError(message, 'Пожалуйста, введите ваше сообщение');
                isValid = false;
            }
            
            if (!isValid) return false;
            
            // Показываем индикатор загрузки
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
            submitBtn.disabled = true;
            
            // В реальном проекте здесь будет отправка данных на сервер
            console.log('Форма отправлена:', {
                name: name.value,
                phone: phone.value,
                email: email ? email.value : '',
                subject: subject ? subject.value : '',
                message: message.value
            });
            
            // Имитация отправки
            setTimeout(() => {
                // Показываем сообщение об успешной отправке
                showFormStatus('success', 'Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
                
                // Сбрасываем форму
                contactForm.reset();
                
                // Восстанавливаем кнопку
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Автоматически скрываем сообщение через 5 секунд
                setTimeout(() => {
                    const statusElement = document.querySelector('.form-status');
                    if (statusElement) {
                        statusElement.style.display = 'none';
                    }
                }, 5000);
            }, 1500);
            
            return false;
        });
    }
    
    // Вспомогательная функция для пометки ошибок
    function markError(input, message) {
        if (!input) return;
        
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            formGroup.classList.add('error');
            
            // Удаляем предыдущее сообщение об ошибке
            const existingError = formGroup.querySelector('.error-message');
            if (existingError) existingError.remove();
            
            // Добавляем новое сообщение об ошибке
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.style.color = 'var(--error)';
            errorMsg.style.fontSize = '0.85rem';
            errorMsg.style.marginTop = '5px';
            errorMsg.textContent = message;
            formGroup.appendChild(errorMsg);
        }
    }
    
    // Функция для показа статуса формы
    function showFormStatus(type, message) {
        let statusElement = document.querySelector('.form-status');
        
        if (!statusElement) {
            statusElement = document.createElement('div');
            statusElement.className = 'form-status';
            const form = document.querySelector('form');
            if (form) form.insertBefore(statusElement, form.firstChild);
        }
        
        statusElement.className = `form-status ${type}`;
        statusElement.textContent = message;
        statusElement.style.display = 'block';
    }
}

// Фиксация хедера при прокрутке
function initHeaderScroll() {
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(13, 71, 161, 0.15)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(13, 71, 161, 0.1)';
            header.style.backgroundColor = 'var(--white)';
            header.style.backdropFilter = 'none';
        }
    });
}

// Фильтрация товаров в каталоге
function initCatalogFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Удаляем активный класс у всех кнопок в этой группе
            const filterGroup = this.closest('.filter-group');
            filterGroup.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            // Применяем фильтры
            applyFilters();
        });
    });
    
    function applyFilters() {
        const categoryFilter = document.querySelector('.filter-btn[data-filter].active')?.dataset.filter || 'all';
        const priceFilter = document.querySelector('.filter-btn[data-price].active')?.dataset.price || 'all';
        const brandFilter = document.querySelector('.filter-btn[data-brand].active')?.dataset.brand || 'all';
        
        const products = document.querySelectorAll('.product-card');
        let visibleCount = 0;
        
        products.forEach(card => {
            const category = card.dataset.category;
            const price = parseInt(card.dataset.price) || 0;
            const brand = card.dataset.brand;
            
            let showCard = true;
            
            // Фильтр по категории
            if (categoryFilter !== 'all' && category !== categoryFilter) {
                showCard = false;
            }
            
            // Фильтр по цене
            if (priceFilter !== 'all') {
                switch (priceFilter) {
                    case '0-5000':
                        if (price < 0 || price > 5000) showCard = false;
                        break;
                    case '5000-15000':
                        if (price < 5000 || price > 15000) showCard = false;
                        break;
                    case '15000-30000':
                        if (price < 15000 || price > 30000) showCard = false;
                        break;
                    case '30000+':
                        if (price < 30000) showCard = false;
                        break;
                }
            }
            
            // Фильтр по бренду
            if (brandFilter !== 'all' && brand !== brandFilter) {
                showCard = false;
            }
            
            // Показываем или скрываем карточку
            if (showCard) {
                card.style.display = 'block';
                visibleCount++;
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
        
        // Показываем сообщение, если ничего не найдено
        const noResults = document.getElementById('no-results');
        if (visibleCount === 0) {
            if (!noResults) {
                const message = document.createElement('div');
                message.id = 'no-results';
                message.style.textAlign = 'center';
                message.style.padding = '40px';
                message.style.gridColumn = '1 / -1';
                message.innerHTML = `
                    <i class="fas fa-search" style="font-size: 48px; color: var(--text-light); margin-bottom: 20px;"></i>
                    <h3 style="color: var(--text-dark); margin-bottom: 10px;">Товары не найдены</h3>
                    <p style="color: var(--text-light);">Попробуйте изменить параметры фильтрации</p>
                    <button class="btn btn-blue" style="margin-top: 20px;" onclick="resetFilters()">Сбросить фильтры</button>
                `;
                const grid = document.querySelector('.products-grid');
                if (grid) grid.appendChild(message);
            }
        } else if (noResults) {
            noResults.remove();
        }
    }
    
    // Добавляем функцию resetFilters в глобальную область видимости
    window.resetFilters = function() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            if (btn.dataset.filter === 'all' || btn.dataset.price === 'all' || btn.dataset.brand === 'all') {
                btn.click();
            }
        });
    };
}

// Интерактивность карточек товаров
function initProductCards() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Если клик был по ссылке или кнопке - не обрабатываем
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
                return;
            }
            
            // Ищем ссылку "Подробнее" в карточке
            const detailLink = this.querySelector('a[href="#"]');
            if (detailLink) {
                // В реальном проекте здесь будет переход на страницу товара
                // Пока просто покажем уведомление
                const productName = this.querySelector('.product-title').textContent;
                showQuickView(productName);
            }
        });
    });
    
    function showQuickView(productName) {
        // Создаем модальное окно быстрого просмотра
        const modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        modal.style.zIndex = '2000';
        modal.style.opacity = '0';
        modal.style.transition = 'opacity 0.3s';
        
        modal.innerHTML = `
            <div style="background: white; padding: 30px; border-radius: 10px; max-width: 500px; width: 90%; position: relative;">
                <button class="close-modal" style="position: absolute; top: 10px; right: 10px; background: none; border: none; font-size: 24px; cursor: pointer; color: var(--text-light);">&times;</button>
                <h3 style="color: var(--primary-blue); margin-bottom: 20px;">${productName}</h3>
                <p style="color: var(--text-light); margin-bottom: 20px;">Для получения подробной информации о товаре, пожалуйста, свяжитесь с нами по телефону или через форму обратной связи.</p>
                <div style="display: flex; gap: 10px;">
                    <a href="contacts.html" class="btn btn-blue">Связаться с нами</a>
                    <button class="btn close-modal">Закрыть</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Анимация появления
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
        
        // Обработка закрытия модального окна
        modal.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', function() {
                modal.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(modal);
                    document.body.style.overflow = '';
                }, 300);
            });
        });
        
        // Закрытие по клику на фон
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(modal);
                    document.body.style.overflow = '';
                }, 300);
            }
        });
    }
}

// Обработка кликов по телефону
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.phone, .footer-contact-item a[href^="tel:"]').forEach(element => {
        element.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                // На мобильных устройствах показываем подтверждение
                if (confirm('Позвонить по номеру +7 (915) 901-38-01?')) {
                    window.location.href = 'tel:+79159013801';
                }
                e.preventDefault();
            }
        });
    });
});