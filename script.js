document.addEventListener('DOMContentLoaded', function() {
    // Установка текущего года в футере
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Плавная прокрутка по клику на ссылки в меню
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Обработка кнопок "Купить билеты" на карточках мероприятий
    document.querySelectorAll('.event-button').forEach(button => {
        button.addEventListener('click', function() {
            const eventName = this.getAttribute('data-event');
            document.querySelector('select[name="event_type"]').value = 'Концерт';
            document.querySelector('textarea[name="message"]').value = `Интересует мероприятие: ${eventName}. Пожалуйста, подберите лучшие места и сообщите стоимость.`;
            
            // Плавный скролл к форме
            document.getElementById('form').scrollIntoView({ behavior: 'smooth' });
            
            // Фокус на первом поле формы
            setTimeout(() => {
                document.querySelector('input[name="name"]').focus();
            }, 800);
        });
    });
    
    // Обработка основной формы
    const ticketForm = document.getElementById('ticketForm');
    const formResult = document.getElementById('formResult');
    
    if (ticketForm) {
        ticketForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const form = this;
            const submitButton = form.querySelector('.submit-button');
            const originalButtonText = submitButton.innerHTML;
            
            // Показываем состояние "отправка"
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправляем заявку...';
            submitButton.disabled = true;
            
            // Скрываем предыдущий результат
            formResult.style.display = 'none';
            
            try {
                // Отправляем данные на сервер
                const formData = new FormData(form);
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData
                });
                
                // Проверяем ответ
                if (response.ok) {
                    const result = await response.text();
                    
                    // Показываем успех
                    formResult.textContent = '✅ Отлично! Ваша заявка отправлена. Мы перезвоним вам в течение 15 минут!';
                    formResult.style.backgroundColor = 'rgba(46, 204, 113, 0.1)';
                    formResult.style.color = '#27ae60';
                    formResult.style.display = 'block';
                    
                    // Очищаем форму
                    form.reset();
                    
                    // Прокручиваем к результату
                    formResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    
                    // Через 10 секунд скрываем сообщение
                    setTimeout(() => {
                        formResult.style.display = 'none';
                    }, 10000);
                    
                } else {
                    throw new Error('Ошибка сервера: ' + response.status);
                }
                
            } catch (error) {
                // Показываем ошибку
                formResult.textContent = '❌ Ошибка отправки. Пожалуйста, позвоните нам по телефону или попробуйте позже.';
                formResult.style.backgroundColor = 'rgba(231, 76, 60, 0.1)';
                formResult.style.color = '#e74c3c';
                formResult.style.display = 'block';
                
                console.error('Ошибка формы:', error);
                
            } finally {
                // Восстанавливаем кнопку
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;
            }
        });
    }
    
    // Показываем/скрываем кнопку "Наверх"
    const toTopButton = document.querySelector('.to-top');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            toTopButton.classList.add('visible');
        } else {
            toTopButton.classList.remove('visible');
        }
    });
    
    // Добавляем анимацию появления элементов при скролле
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за карточками мероприятий и шагами
    document.querySelectorAll('.event-card, .step, .contact-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});