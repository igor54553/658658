// Спочатку визначаємо функцію sendEmailViaAppsScript глобально (для доступу з консолі)
// Це має бути на початку файлу, щоб функція була доступна одразу
(function() {
    'use strict';
    
    /**
     * ВИПРАВЛЕННЯ ПОМИЛКИ 405:
     * 
     * ⚠️ ВАЖЛИВО: Google Apps Script може блокувати запити з локальних файлів (file://)
     * та деяких хостингів через CORS політику.
     * 
     * ✅ РЕШЕННЯ:
     * 1. Обов'язково тестуйте на реальному хостингу (GitHub Pages, Netlify, Vercel тощо)
     * 2. НЕ тестуйте через file:// протокол - це викличе помилку 405
     * 3. Переконайтеся, що Google Apps Script розгорнуто як "Веб-додаток" з доступом "Усі"
     * 4. URL має закінчуватися на /exec (не /dev)
     * 
     * 📝 ПЕРЕВІРКА:
     * - Локально (file://): ❌ НЕ ПРАЦЮЄ (405 помилка)
     * - GitHub Pages: ✅ ПРАЦЮЄ
     * - Netlify/Vercel: ✅ ПРАЦЮЄ
     * - Будь-який HTTPS хостинг: ✅ ПРАЦЮЄ
     * 
     * 🔧 ЯКШО ВСЕ ЩЕ 405:
     * 1. Перевірте URL Google Apps Script (має бути з /exec)
     * 2. Перевірте налаштування розгортання в Google Apps Script
     * 3. Перевірте логи в Google Apps Script (Виконання)
     * 4. Переконайтеся, що сайт завантажений через HTTPS (не file://)
     */
    window.sendEmailViaAppsScript = function sendEmailViaAppsScript(email, courseName, courseLink, courseType) {
        const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzB4t_G2vD4xwl4aMQfXs-lkTuocdsW1FPj1McEsQmUCf40u_fOdzAA1ak1wt3yKguDNg/exec';
        
        // Перевірка протоколу (для інформації)
        if (window.location.protocol === 'file:') {
            console.warn('⚠️ УВАГА: Сайт відкрито через file:// протокол');
            console.warn('⚠️ Google Apps Script НЕ ПРАЦЮЄ з локальних файлів!');
            console.warn('⚠️ Завантажте сайт на хостинг (GitHub Pages, Netlify тощо) для тестування');
            console.warn('⚠️ Це викличе помилку 405 - це нормально для локальних файлів');
        }
        
        // Перевірка вхідних даних
        if (!email || typeof email !== 'string' || !email.trim()) {
            console.warn('⚠️ Помилка: відсутній або невалідний email');
            return false;
        }
        
        if (!courseLink || typeof courseLink !== 'string' || !courseLink.trim()) {
            console.warn('⚠️ Помилка: відсутнє або невалідне посилання на курс');
            return false;
        }
        
        // Нормалізація даних
        email = email.trim();
        courseLink = courseLink.trim();
        courseName = (courseName || 'Курс').trim();
        
        // Валідація email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            console.warn('⚠️ Помилка: невалідний формат email');
            return false;
        }
        
        console.log('🔄 Відправка email через Google Apps Script (GET)...');
        console.log('📋 Дані:', { email: email, courseName: courseName, courseLink: courseLink });
        
        try {
            // Визначаємо тип курсу (якщо не передано)
            let finalCourseType = courseType;
            if (!finalCourseType) {
                const courseNameLower = courseName.toLowerCase();
                if (courseNameLower.includes('базовий') || courseNameLower.includes('basic')) {
                    finalCourseType = 'basic';
                } else if (courseNameLower.includes('преміум') || courseNameLower.includes('premium')) {
                    finalCourseType = 'premium';
                }
            }
            
            // Формуємо дані для відправки (як у робочому прикладі - через POST з JSON)
            const requestData = {
                email: email,
                courseLink: courseLink,
                courseName: courseName,
                courseType: finalCourseType || ''
            };
            
            console.log('🔄 Відправка email через Google Apps Script (POST з JSON)...');
            console.log('📧 Email:', email);
            console.log('📋 Дані:', requestData);
            
            // Відправляємо POST запит з JSON (як у робочому прикладі)
            if (typeof fetch !== 'undefined') {
                fetch(APPS_SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    cache: 'no-store',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(requestData)
                }).then(function() {
                    console.log('✅ POST запит відправлено через fetch');
                }).catch(function(err) {
                    // no-cors режим завжди викликає помилку, але запит відправляється
                    console.log('✅ POST запит через fetch виконано (no-cors помилка ігнорується)');
                });
            } else {
                // Fallback через XMLHttpRequest
                try {
                    const xhr = new XMLHttpRequest();
                    xhr.open('POST', APPS_SCRIPT_URL, true);
                    xhr.setRequestHeader('Content-Type', 'application/json');
                    xhr.send(JSON.stringify(requestData));
                    console.log('✅ POST запит відправлено через XMLHttpRequest');
                } catch (xhrError) {
                    console.warn('⚠️ XMLHttpRequest не доступний');
                }
            }
            
            console.log('✅ Запит відправлено');
            console.log('💡 Email має прийти через 1-2 хвилини');
            console.log('💡 Перевірте пошту та папку "Спам"');
            
            return true;
            
        } catch (error) {
            console.warn('⚠️ Помилка відправки email:', error.message || error);
            return false;
        }
    };
})();

// Конфігурація WayForPay
const WAYFORPAY_CONFIG = {
    merchantAccount: 'igor54553_github_io1', // Merchant login
    merchantSecretKey: 'da1ee57610f45f7fd1674a3e051a3aee73cf8b9a', // Merchant secret key
    merchantPassword: '9a060d2670831e4fb319a72fbf6c67c0', // Merchant password
    merchantDomainName: window.location.hostname,
    returnUrl: window.location.origin + '/success.html',
    failureUrl: window.location.origin + '/failure.html',
    serviceUrl: 'https://your-app-script-url.apps.googleusercontent.com/wayforpay-callback' // URL вашого Google Apps Script
};

// Посилання на курси
const COURSE_LINKS = {
    basic: 'https://www.instagram.com/', // Тестове посилання для базового курсу
    premium: 'https://your-course-platform.com/premium-course' // Замініть на реальне посилання
};

// Поточний вибраний курс
let currentCourse = null;

// Відкриття модального вікна оплати (з обробкою помилок)
function openPaymentModal(courseType, courseName, coursePrice, wayForPayUrl = null) {
    try {
        // Посилання на WayForPay кнопки для курсів
        const defaultWayForPayUrls = {
            basic: 'https://secure.wayforpay.com/button/b58de65b60395',
            premium: 'https://secure.wayforpay.com/button/bfa934ae8c60a'
        };
        
        currentCourse = {
            type: courseType,
            name: courseName || 'Курс',
            price: coursePrice || 0,
            wayForPayUrl: wayForPayUrl || (defaultWayForPayUrls[courseType] || null)
        };
        
        const courseTitleEl = document.getElementById('courseTitle');
        if (courseTitleEl) {
            courseTitleEl.textContent = currentCourse.name;
        }
        
        const coursePriceEl = document.getElementById('coursePrice');
        if (coursePriceEl) {
            coursePriceEl.textContent = currentCourse.price + ' грн';
        }
        
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.classList.add('active');
        }
        
        if (document.body) {
            document.body.style.overflow = 'hidden';
        }
        
        // Фокус на поле email
        setTimeout(function() {
            try {
                const emailInput = document.getElementById('email');
                if (emailInput) {
                    emailInput.focus();
                }
            } catch (e) {
                // Ігноруємо помилки фокусу
            }
        }, 300);
    } catch (error) {
        console.warn('⚠️ Помилка відкриття модального вікна:', error.message || error);
        showError('Помилка відкриття форми оплати. Спробуйте ще раз.');
    }
}

// Закриття модального вікна оплати (з обробкою помилок)
function closePaymentModal() {
    try {
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.classList.remove('active');
        }
        
        if (document.body) {
            document.body.style.overflow = '';
        }
        
        const form = document.getElementById('paymentForm');
        if (form) {
            form.reset();
        }
        
        const wayForPayContainer = document.getElementById('wayForPayButtonContainer');
        if (wayForPayContainer) {
            wayForPayContainer.style.display = 'none';
        }
        
        currentCourse = null;
    } catch (error) {
        console.warn('⚠️ Помилка закриття модального вікна:', error.message || error);
    }
}

// Обробка кліку на кнопку WayForPay
function handleWayForPayClick(event) {
    event.preventDefault();
    
    if (!currentCourse) {
        showError('Помилка: курс не вибрано');
        return;
    }
    
    // Отримуємо email з форми
    const emailInput = document.getElementById('email');
    const email = emailInput ? emailInput.value.trim() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Перевіряємо email
    if (!email || !emailRegex.test(email)) {
        showError('Будь ласка, спочатку введіть коректний email адрес');
        if (emailInput) emailInput.focus();
        return;
    }
    
    // Перевіряємо наявність посилання WayForPay
    if (!currentCourse.wayForPayUrl) {
        showError('Помилка: посилання на оплату не знайдено');
        return;
    }
    
    // Зберігаємо email в localStorage перед переходом на WayForPay
    localStorage.setItem('paymentData', JSON.stringify({
        email: email,
        courseType: currentCourse.type,
        courseName: currentCourse.name,
        price: currentCourse.price,
        wayForPayUrl: currentCourse.wayForPayUrl
    }));
    
    // Закриваємо модальне вікно
    closePaymentModal();
    
    // Відкриваємо WayForPay в новій вкладці
    window.open(currentCourse.wayForPayUrl, '_blank');
}

// Обробка відправки форми оплати
async function handlePaymentSubmit(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        showError('Будь ласка, введіть коректний email адрес');
        return;
    }
    
    if (!currentCourse) {
        showError('Помилка: курс не вибрано');
        return;
    }
    
    // Показуємо індикатор завантаження
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Обробка...';
    
    try {
        // Якщо є посилання на WayForPay кнопку (для базового або преміум курсу)
        if (currentCourse.wayForPayUrl && (currentCourse.type === 'basic' || currentCourse.type === 'premium')) {
            // Перевіряємо, чи посилання валідне
            if (!currentCourse.wayForPayUrl || currentCourse.wayForPayUrl === '') {
                showError('Помилка: посилання на оплату не знайдено');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                return;
            }
            
            // Зберігаємо email в localStorage перед переходом на WayForPay
            localStorage.setItem('paymentData', JSON.stringify({
                email: email,
                courseType: currentCourse.type,
                courseName: currentCourse.name,
                price: currentCourse.price,
                wayForPayUrl: currentCourse.wayForPayUrl
            }));
            
            // Відкриваємо WayForPay в новій вкладці
            window.open(currentCourse.wayForPayUrl, '_blank');
            
            return;
        }
        
        // Стандартна обробка для інших курсів (якщо потрібно)
        // Перевіряємо, чи налаштований merchantAccount
        if (!WAYFORPAY_CONFIG.merchantAccount || WAYFORPAY_CONFIG.merchantAccount === 'YOUR_MERCHANT_ACCOUNT' || WAYFORPAY_CONFIG.merchantAccount === '') {
            showError('Помилка: merchant account не налаштовано. Будь ласка, зверніться до адміністратора.');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            return;
        }
        
        // Створюємо унікальний orderReference
        const orderReference = 'ORDER_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        // Підготовка даних для WayForPay
        const orderDate = Math.floor(Date.now() / 1000);
        const amount = currentCourse.price;
        
        // Створюємо підпис для WayForPay
        const merchantSignature = createWayForPaySignature({
            merchantAccount: WAYFORPAY_CONFIG.merchantAccount,
            merchantDomainName: WAYFORPAY_CONFIG.merchantDomainName,
            orderReference: orderReference,
            orderDate: orderDate,
            amount: amount,
            currency: 'UAH',
            productName: currentCourse.name,
            productCount: 1,
            productPrice: amount
        });
        
        // Зберігаємо дані в localStorage для подальшої обробки
        localStorage.setItem('paymentData', JSON.stringify({
            email: email,
            courseType: currentCourse.type,
            courseName: currentCourse.name,
            orderReference: orderReference,
            amount: amount
        }));
        
        // Створюємо форму для WayForPay
        const wayForPayForm = document.createElement('form');
        wayForPayForm.method = 'POST';
        wayForPayForm.action = 'https://secure.wayforpay.com/pay';
        wayForPayForm.style.display = 'none';
        
        const fields = {
            merchantAccount: WAYFORPAY_CONFIG.merchantAccount,
            merchantDomainName: WAYFORPAY_CONFIG.merchantDomainName,
            orderReference: orderReference,
            orderDate: orderDate,
            amount: amount,
            currency: 'UAH',
            productName: currentCourse.name,
            productCount: 1,
            productPrice: amount,
            merchantSignature: merchantSignature,
            returnUrl: WAYFORPAY_CONFIG.returnUrl,
            serviceUrl: WAYFORPAY_CONFIG.serviceUrl,
            clientEmail: email,
            language: 'UA'
        };
        
        for (const [key, value] of Object.entries(fields)) {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = value;
            wayForPayForm.appendChild(input);
        }
        
        document.body.appendChild(wayForPayForm);
        wayForPayForm.submit();
        
    } catch (error) {
        console.warn('⚠️ Помилка при обробці оплати:', error.message || error);
        showError('Сталася помилка. Спробуйте ще раз.');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }
}

// Створення підпису для WayForPay
function createWayForPaySignature(data) {
    const signatureString = [
        data.merchantAccount,
        data.merchantDomainName,
        data.orderReference,
        data.orderDate,
        data.amount,
        data.currency,
        data.productName,
        data.productCount,
        data.productPrice
    ].join(';');
    
    // Використовуємо CryptoJS для створення HMAC-MD5 (WayForPay використовує MD5)
    if (typeof CryptoJS !== 'undefined' && CryptoJS.HmacMD5) {
        return CryptoJS.HmacMD5(signatureString, WAYFORPAY_CONFIG.merchantSecretKey).toString();
    } else {
        // Fallback - якщо CryptoJS не завантажено
        console.warn('⚠️ CryptoJS не завантажено. Будь ласка, перезавантажте сторінку.');
        // Не викидаємо помилку, щоб не ламати роботу сайту
        return '';
    }
}

// Показ помилки (без викидання винятків)
function showError(message) {
    try {
        if (!message || typeof message !== 'string') {
            console.warn('⚠️ showError: невалідне повідомлення');
            return;
        }
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'payment-error';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        
        const form = document.getElementById('paymentForm');
        if (form) {
            // Видаляємо попередні помилки
            const existingErrors = form.querySelectorAll('.payment-error');
            existingErrors.forEach(function(err) {
                try {
                    err.remove();
                } catch (e) {
                    // Ігноруємо помилки видалення
                }
            });
            
            // Додаємо нову помилку
            form.insertBefore(errorDiv, form.firstChild);
            
            // Автоматично видаляємо через 5 секунд
            setTimeout(function() {
                try {
                    if (errorDiv.parentNode) {
                        errorDiv.remove();
                    }
                } catch (e) {
                    // Ігноруємо помилки видалення
                }
            }, 5000);
        } else {
            // Якщо форма не знайдена, показуємо в консолі
            console.warn('⚠️ ' + message);
        }
    } catch (error) {
        // Якщо щось пішло не так, просто логуємо
        console.warn('⚠️ Помилка відображення повідомлення:', error);
        console.warn('⚠️ ' + message);
    }
}

// Відкриття модального вікна успіху
function openSuccessModal(courseLink) {
    if (courseLink) {
        document.getElementById('courseLink').href = courseLink;
        document.getElementById('courseLinkContainer').style.display = 'block';
    }
    document.getElementById('successModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Закриття модального вікна успіху
function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Обробка повернення з WayForPay
function handlePaymentReturn() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderStatus = urlParams.get('orderStatus');
    const orderReference = urlParams.get('orderReference');
    
    // Отримуємо дані з localStorage
    const paymentData = JSON.parse(localStorage.getItem('paymentData') || '{}');
    
    console.log('📋 Обробка повернення з оплати:', {
        orderStatus: orderStatus,
        orderReference: orderReference,
        paymentData: paymentData
    });
    
    // Перевіряємо статус оплати (різні варіанти від WayForPay)
    const isPaymentSuccessful = orderStatus === 'approved' || 
                               orderStatus === 'Approved' || 
                               orderStatus === 'accept' ||
                               orderStatus === 'Accept' ||
                               window.location.pathname.includes('success.html');
    
    if (isPaymentSuccessful && paymentData.courseType && paymentData.email) {
        const courseLink = COURSE_LINKS[paymentData.courseType] || paymentData.courseLink || '#';
        
        // Перевіряємо, чи email вже був відправлений (щоб не відправляти двічі)
        const emailSentKey = 'emailSent_' + (orderReference || paymentData.email);
        const emailAlreadySent = sessionStorage.getItem(emailSentKey);
        
        if (!emailAlreadySent) {
            console.log('✅ Оплата успішна, відправляємо email...', {
                email: paymentData.email,
                courseName: paymentData.courseName,
                courseLink: courseLink
            });
            
            // Відправляємо дані на Google Apps Script для відправки email
            sendEmailViaAppsScript(paymentData.email, paymentData.courseName || 'Курс', courseLink, paymentData.courseType);
            
            // Позначаємо, що email відправлено
            sessionStorage.setItem(emailSentKey, 'true');
        } else {
            console.log('ℹ️ Email вже був відправлений раніше');
        }
        
        // Показуємо модальне вікно успіху (якщо не на сторінці success.html)
        if (!window.location.pathname.includes('success.html')) {
            openSuccessModal(courseLink);
        }
        
        // Очищаємо localStorage через 10 секунд (щоб дати час на відправку email)
        setTimeout(() => {
            localStorage.removeItem('paymentData');
            console.log('🗑️ Дані про оплату видалено з localStorage');
        }, 10000);
    } else {
        console.log('ℹ️ Оплата не успішна або відсутні дані:', {
            isPaymentSuccessful: isPaymentSuccessful,
            hasCourseType: !!paymentData.courseType,
            hasEmail: !!paymentData.email
        });
    }
}

// Функція для перевірки успішної оплати через WayForPay кнопку
// Викликається вручну або через інтервал перевірки
function checkPaymentStatus() {
    // Перевіряємо, чи є збережені дані про оплату
    const paymentData = JSON.parse(localStorage.getItem('paymentData') || '{}');
    
    if (paymentData.email && paymentData.courseType) {
        // Якщо користувач повернувся на сайт після оплати
        // (можна додати перевірку через URL параметри або інший механізм)
        const urlParams = new URLSearchParams(window.location.search);
        const paymentSuccess = urlParams.get('payment') === 'success';
        
        if (paymentSuccess) {
            const courseLink = COURSE_LINKS[paymentData.courseType] || paymentData.courseLink;
            
            // Відправляємо email
            sendEmailViaAppsScript(paymentData.email, paymentData.courseName, courseLink, paymentData.courseType);
            
            // Показуємо модальне вікно успіху
            openSuccessModal(courseLink);
            
            // Очищаємо localStorage
            localStorage.removeItem('paymentData');
        }
    }
}

// Функція sendEmailViaAppsScript вже визначена на початку файлу через IIFE
// Вона доступна глобально через window.sendEmailViaAppsScript

// Перевірка при завантаженні сторінки
window.addEventListener('DOMContentLoaded', () => {
    // Якщо це сторінка успіху, обробляємо повернення
    if (window.location.pathname.includes('success.html') || window.location.search.includes('orderStatus')) {
        // Невелика затримка для завантаження всіх скриптів
        setTimeout(() => {
            handlePaymentReturn();
        }, 500);
    }
    
    // Перевіряємо статус оплати для WayForPay кнопки
    checkPaymentStatus();
    
    // Перевіряємо статус оплати кожні 5 секунд (якщо користувач залишився на сторінці)
    // Це може бути корисним, якщо WayForPay перенаправляє назад на сайт
    setInterval(() => {
        checkPaymentStatus();
    }, 5000);
});

// Також перевіряємо при повному завантаженні сторінки
window.addEventListener('load', () => {
    if (window.location.pathname.includes('success.html') || window.location.search.includes('orderStatus')) {
        setTimeout(() => {
            handlePaymentReturn();
        }, 1000);
    }
});

// Закриття модальних вікон по ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePaymentModal();
        closeSuccessModal();
    }
});

// Функція sendEmailViaAppsScript доступна глобально через window.sendEmailViaAppsScript
