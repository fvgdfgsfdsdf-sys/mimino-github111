// 1. Сброс прокрутки наверх при загрузке страницы
if ('scrollRestoration' in history) { 
    history.scrollRestoration = 'manual'; 
}
window.scrollTo(0, 0);

// 2. Закрытие мобильного меню при клике на ссылки
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('nav ul').classList.remove('active');
    });
});

// 3. Функция копирования адреса в буфер обмена
function copyAddress() {
    const address = document.getElementById('addressText').innerText;
    navigator.clipboard.writeText(address).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '✅ Скопировано!';
        btn.style.color = '#2ecc71';
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.color = 'var(--primary)';
        }, 2000);
    }).catch(err => {
        alert('Не удалось скопировать адрес. Пожалуйста, выделите его вручную.');
    });
}

// 4. Каскадная анимация появления элементов при прокрутке (Intersection Observer)
const observerOptions = { 
    threshold: 0.1, 
    rootMargin: "0px 0px -50px 0px" 
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            
            if (el.classList.contains('feature-card')) {
                const parent = el.parentNode;
                const index = Array.from(parent.children).indexOf(el);
                setTimeout(() => { el.classList.add('visible'); }, index * 200);
            } 
            else if (el.classList.contains('smooth-reveal')) {
                const parent = el.parentNode;
                const index = Array.from(parent.children).indexOf(el);
                setTimeout(() => { el.classList.add('visible'); }, (index % 3) * 300);
            }
            else if (el.classList.contains('creative-info-item')) {
                const parent = el.parentNode;
                const index = Array.from(parent.children).indexOf(el);
                setTimeout(() => { el.classList.add('visible'); }, index * 300);
            }
            else {
                el.classList.add('visible');
            }
            observer.unobserve(el);
        }
    });
}, observerOptions);

// Запускаем наблюдение за всеми нужными элементами
document.querySelectorAll('.about-title, .slow-reveal, .feature-card, .reveal, .reveal-left, .reveal-right, .creative-info-item, .creative-telegram-btn, .creative-map-container, .contact-photo-wrapper, .smooth-reveal').forEach(el => {
    observer.observe(el);
});