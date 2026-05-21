// ----- ДАННЫЕ ТОВАРОВ (магазин обуви) -----
const allProducts = [
    { id: 1, name: "Nike Air Max Pulse", price: 12990, oldPrice: 15990, emoji: "👟", category: "кроссовки" },
    { id: 2, name: "Adidas Samba OG", price: 8990, oldPrice: 10990, emoji: "👞", category: "кеды" },
    { id: 3, name: "New Balance 530", price: 11290, oldPrice: 13990, emoji: "👟", category: "кроссовки" },
    { id: 4, name: "ASICS Gel-1130", price: 7990, oldPrice: 9990, emoji: "👟", category: "кроссовки" },
    { id: 5, name: "Puma Suede Classic", price: 6490, oldPrice: 7990, emoji: "👞", category: "кеды" },
    { id: 6, name: "Reebok Club C 85", price: 7490, oldPrice: 8990, emoji: "👟", category: "кроссовки" },
    { id: 7, name: "Timberland 6-Inch", price: 16990, oldPrice: 19990, emoji: "🥾", category: "ботинки" },
    { id: 8, name: "Converse Chuck 70", price: 5990, oldPrice: 7490, emoji: "👟", category: "кеды" },
    { id: 9, name: "Vans Old Skool", price: 5490, oldPrice: 6990, emoji: "👟", category: "кеды" },
    { id: 10, name: "Hoka Clifton 9", price: 14990, oldPrice: 16990, emoji: "👟", category: "кроссовки" }
];

let visibleCount = 6; // начальное количество карточек

// ----- ОТРИСОВКА КАРТОЧЕК -----
function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;
    
    const productsToShow = allProducts.slice(0, visibleCount);
    
    grid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-card__image">
                ${product.emoji}
            </div>
            <div class="product-card__info">
                <div class="product-card__title">${product.name}</div>
                <div class="product-card__price">
                    ${product.price.toLocaleString()} ₽
                    ${product.oldPrice ? `<span class="product-card__old-price">${product.oldPrice.toLocaleString()} ₽</span>` : ''}
                </div>
                <button class="product-card__btn" data-name="${product.name}">В корзину</button>
            </div>
        </div>
    `).join('');
    
    // Добавляем обработчики для кнопок "В корзину"
    document.querySelectorAll('.product-card__btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productName = btn.getAttribute('data-name');
            alert(`✅ ${productName} добавлен в корзину!`);
        });
    });
    
    // Скрываем кнопку "Показать ещё", если показаны все товары
    const showMoreBtn = document.getElementById('showMoreBtn');
    if (showMoreBtn) {
        if (visibleCount >= allProducts.length) {
            showMoreBtn.style.display = 'none';
        } else {
            showMoreBtn.style.display = 'inline-block';
        }
    }
}

// ----- КНОПКА "ПОКАЗАТЬ ЕЩЁ" -----
function setupShowMore() {
    const showMoreBtn = document.getElementById('showMoreBtn');
    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', () => {
            visibleCount += 3;
            if (visibleCount > allProducts.length) {
                visibleCount = allProducts.length;
            }
            renderCatalog();
        });
    }
}

// ----- ТЁМНАЯ ТЕМА (localStorage) -----
function setupTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');
    
    // Применяем сохранённую тему
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        if (themeToggle) themeToggle.textContent = '☀️';
    } else {
        document.body.classList.remove('dark');
        if (themeToggle) themeToggle.textContent = '🌙';
    }
    
    // Обработчик переключения
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            themeToggle.textContent = isDark ? '☀️' : '🌙';
        });
    }
}

// ----- ФОРМА ОБРАТНОЙ СВЯЗИ (валидация + console.log) -----
function setupForm() {
    const form = document.getElementById('feedbackForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const message = document.getElementById('message')?.value.trim() || '';
        const emailError = document.getElementById('emailError');
        
        let isValid = true;
        
        // Валидация email
        const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        if (!email) {
            if (emailError) {
                emailError.textContent = 'Email обязателен для заполнения';
                emailError.classList.add('show');
            }
            isValid = false;
        } else if (!emailRegex.test(email)) {
            if (emailError) {
                emailError.textContent = 'Введите корректный email (например: name@domain.com)';
                emailError.classList.add('show');
            }
            isValid = false;
        } else {
            if (emailError) {
                emailError.textContent = '';
                emailError.classList.remove('show');
            }
        }
        
        if (isValid) {
            // Вывод данных в консоль
            console.log('📬 Новая заявка с сайта SoleStyle:');
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            console.log(`👤 Имя: ${name || 'Не указано'}`);
            console.log(`📧 Email: ${email}`);
            console.log(`💬 Сообщение: ${message || '—'}`);
            console.log(`🕒 Время: ${new Date().toLocaleString()}`);
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            
            alert('Спасибо! Ваше сообщение отправлено. Наш менеджер свяжется с вами в ближайшее время.');
            form.reset();
        } else {
            alert('Пожалуйста, заполните все обязательные поля корректно.');
        }
    });
}

// ----- ПЛАВНАЯ ПРОКРУТКА ДЛЯ ЯКОРНЫХ ССЫЛОК -----
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ----- ИНИЦИАЛИЗАЦИЯ -----
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    setupShowMore();
    setupTheme();
    setupForm();
    setupSmoothScroll();
});
