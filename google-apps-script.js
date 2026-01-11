/**
 * Google Apps Script для відправки email з посиланням на курс
 * 
 * ⚠️ ВАЖЛИВО ДЛЯ ВИПРАВЛЕННЯ ПОМИЛКИ 405:
 * 
 * 1. РОЗГОРНУТТЯ:
 *    - Відкрийте https://script.google.com/
 *    - Виберіть проект → "Розгорнути" → "Нове розгортання"
 *    - Тип: "Веб-додаток"
 *    - Виконання від імені: "Мені"
 *    - Хто має доступ: "Усі" (ОБОВ'ЯЗКОВО! Не "Тільки я")
 *    - Натисніть "Розгорнути"
 *    - Скопіюйте URL з /exec (НЕ /dev)
 * 
 * 2. ПЕРЕВІРКА:
 *    - Відкрийте URL в браузері: https://script.google.com/macros/s/YOUR_ID/exec?email=test@test.com&courseLink=https://test.com
 *    - Має повернутися JSON: {"ok":true} або {"status":"active"}
 *    - Якщо 405 - перевірте налаштування розгортання
 * 
 * 3. ЛОГИ:
 *    - Відкрийте "Виконання" в Google Apps Script
 *    - Перевірте, чи є запити від сайту
 *    - Якщо немає - проблема в CORS або URL
 * 
 * ⚠️ ВИПРАВЛЕННЯ ПОМИЛКИ 405:
 * 
 * Якщо ви отримуєте помилку 405 при виклику з сайту:
 * 
 * 1. ПЕРЕВІРТЕ РОЗГОРНУТТЯ:
 *    - Відкрийте https://script.google.com/
 *    - Виберіть ваш проект
 *    - Натисніть "Розгорнути" → "Нове розгортання"
 *    - Тип: "Веб-додаток"
 *    - Виконання від імені: "Мені"
 *    - Хто має доступ: "Усі" (ОБОВ'ЯЗКОВО!)
 *    - Натисніть "Розгорнути"
 *    - Скопіюйте URL з /exec (НЕ /dev)
 * 
 * 2. ПЕРЕВІРТЕ URL:
 *    - URL має закінчуватися на /exec
 *    - Приклад: https://script.google.com/macros/s/.../exec
 *    - НЕ використовуйте /dev для продакшн
 * 
 * 3. ПЕРЕВІРТЕ ЛОГИ:
 *    - Відкрийте "Виконання" в Google Apps Script
 *    - Перевірте, чи є запити від сайту
 *    - Якщо немає запитів - проблема в CORS або URL
 * 
 * 4. ТЕСТУВАННЯ:
 *    - ❌ НЕ працює з file:// (локальні файли)
 *    - ✅ Працює з GitHub Pages
 *    - ✅ Працює з Netlify/Vercel
 *    - ✅ Працює з будь-яким HTTPS хостингом
 * 
 * ІНСТРУКЦІЯ З ВСТАНОВЛЕННЯ:
 * 
 * 1. Відкрийте https://script.google.com/
 * 2. Створіть новий проект
 * 3. Скопіюйте весь цей код у редактор
 * 4. Замініть YOUR_EMAIL@gmail.com на ваш email
 * 5. Збережіть проект (Ctrl+S)
 * 6. Натисніть "Розгорнути" > "Нове розгортання"
 * 7. Виберіть тип "Веб-додаток"
 * 8. Встановіть:
 *    - Виконання від імені: Мені
 *    - Хто має доступ: Усі
 * 9. Натисніть "Розгорнути"
 * 10. Скопіюйте URL веб-додатку та вставте його в payment.js (APPS_SCRIPT_URL)
 * 
 * ДЛЯ ОБРОБКИ CALLBACK ВІД WAYFORPAY:
 * 11. Створіть окрему функцію doPost для обробки callback від WayForPay
 * 12. Додайте URL цієї функції в serviceUrl у payment.js
 */

// Email відправника (ваш email)
// ВАЖЛИВО: Замініть на ваш реальний Gmail адрес
// Цей email буде використовуватися для відправки листів
const SENDER_EMAIL = 'YOUR_EMAIL@gmail.com';

// Шаблон email
const EMAIL_TEMPLATE = {
  subject: 'Доступ до курсу - Навчальний Центр',
  body: (courseName, courseLink) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5;">
      <div style="background: linear-gradient(135deg, #FF7F50 0%, #FF8C42 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 28px;">Вітаємо!</h1>
      </div>
      
      <div style="background: #fff; padding: 40px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
          Дякуємо за оплату курсу <strong>${courseName}</strong>!
        </p>
        
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
          Ваш доступ до курсу активовано. Перейдіть за посиланням нижче, щоб почати навчання:
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${courseLink}" 
             style="display: inline-block; padding: 15px 40px; background: linear-gradient(135deg, #FF7F50 0%, #FF8C42 100%); 
                    color: #fff; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;
                    box-shadow: 0 4px 15px rgba(255, 127, 80, 0.4);">
            Перейти до курсу
          </a>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 14px; line-height: 1.6;">
            <strong>Посилання на курс:</strong><br>
            <a href="${courseLink}" style="color: #FF7F50; word-break: break-all;">${courseLink}</a>
          </p>
        </div>
        
        <p style="color: #666; font-size: 14px; line-height: 1.6; margin-top: 30px;">
          Якщо у вас виникли питання, звертайтеся до нашої служби підтримки.
        </p>
      </div>
      
      <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
        <p>© 2025 Навчальний Центр. Всі права захищені.</p>
      </div>
    </div>
  `
};

/**
 * Головна функція для обробки POST запитів від сайту (як у робочому прикладі)
 * Ця функція викликається автоматично при POST запиті від сайту
 */
function doPost(e) {
  try {
    Logger.log('=== ПОЧАТОК ОБРОБКИ POST ЗАПИТУ ===');
    
    // Отримуємо дані з JSON (як у робочому прикладі)
    var data = JSON.parse(e.postData.contents || "{}");
    var email = (data.email || "").trim();
    var courseLink = (data.courseLink || data.guideUrl || "").trim();
    var courseName = (data.courseName || "").trim();
    var courseType = (data.courseType || "").trim(); // 'basic' або 'premium'
    
    Logger.log('Отримані дані: email=' + email + ', courseName=' + courseName + ', courseLink=' + courseLink + ', courseType=' + courseType);
    
    // Валідація даних
    if (!email || !courseLink) {
      Logger.log('Помилка: відсутні email або courseLink');
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: "missing email or courseLink" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Валідація email формату
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Logger.log('Помилка: невалідний email - ' + email);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: "invalid email format" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    Logger.log('Відправка email на: ' + email + ', курс: ' + courseName + ' (' + courseType + ')');
    
    // Формуємо тему листа залежно від типу курсу
    var subject = courseName ? ('Доступ до курсу - ' + courseName) : 'Доступ до курсу - Навчальний Центр';
    
    // Використовуємо шаблон email або простий HTML (як у робочому прикладі)
    var htmlBody;
    if (typeof EMAIL_TEMPLATE !== 'undefined' && EMAIL_TEMPLATE.body) {
      htmlBody = EMAIL_TEMPLATE.body(courseName || 'Курс', courseLink);
    } else {
      // Простий HTML (як у робочому прикладі)
      htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">' +
        '<h2 style="color: #FF7F50;">Дякуємо за придбання!</h2>' +
        '<p>Ви успішно оплатили курс: <strong>' + (courseName || 'Курс') + '</strong></p>' +
        '<p><a href="' + courseLink + '" style="display: inline-block; padding: 15px 30px; background: #FF7F50; color: #fff; text-decoration: none; border-radius: 8px; font-weight: bold;">Натисніть, щоб відкрити курс</a></p>' +
        '<p style="margin-top: 20px; color: #666;">Якщо кнопка не працює, скопіюйте посилання:</p>' +
        '<p style="word-break: break-all; color: #FF7F50;">' + courseLink + '</p>' +
        '</div>';
    }
    
    // Відправляємо лист
    MailApp.sendEmail({
      to: email,
      subject: subject,
      htmlBody: htmlBody
    });
    
    Logger.log('✅ Email успішно відправлено на: ' + email);
    
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    Logger.log('❌ Помилка обробки запиту: ' + String(err));
    Logger.log('Stack trace: ' + err.stack);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Функція для відправки email з посиланням на курс
 * @param {string} email - Email адреса отримувача
 * @param {string} courseName - Назва курсу
 * @param {string} courseLink - Посилання на курс
 */
function sendCourseEmail(email, courseName, courseLink) {
  try {
    // Валідація вхідних даних
    if (!email || !courseName || !courseLink) {
      throw new Error('Відсутні обов\'язкові параметри для відправки email');
    }
    
    const subject = EMAIL_TEMPLATE.subject;
    const htmlBody = EMAIL_TEMPLATE.body(courseName, courseLink);
    
    // Відправка email через Gmail API
    MailApp.sendEmail({
      to: email,
      subject: subject,
      htmlBody: htmlBody,
      name: 'Навчальний Центр'
    });
    
    Logger.log('✅ Email успішно відправлено на: ' + email);
    Logger.log('   Курс: ' + courseName);
    Logger.log('   Посилання: ' + courseLink);
    
    return true;
    
  } catch (error) {
    Logger.log('❌ Помилка відправки email: ' + error.toString());
    Logger.log('   Email: ' + email);
    Logger.log('   Курс: ' + courseName);
    Logger.log('   Stack trace: ' + error.stack);
    throw error;
  }
}

/**
 * Функція для обробки callback від WayForPay
 * Додайте цей URL в serviceUrl у payment.js
 */
function doPostWayForPay(e) {
  try {
    // Отримуємо дані від WayForPay
    const data = e.parameter;
    
    // Логуємо дані для відлагодження
    Logger.log('WayForPay callback: ' + JSON.stringify(data));
    
    // Перевіряємо статус оплати
    if (data.orderStatus === 'Approved') {
      // Отримуємо дані з orderReference (ми зберігали там email та courseType)
      const orderReference = data.orderReference;
      
      // Тут можна додати логіку для отримання даних з бази даних
      // або зберігати дані в Google Sheets
      
      // Відправляємо email (якщо маємо дані)
      // sendCourseEmail(email, courseName, courseLink);
    }
    
    // Повертаємо відповідь для WayForPay
    return ContentService.createTextOutput('OK').setMimeType(ContentService.MimeType.TEXT);
    
  } catch (error) {
    Logger.log('Помилка обробки WayForPay callback: ' + error.toString());
    return ContentService.createTextOutput('ERROR').setMimeType(ContentService.MimeType.TEXT);
  }
}

/**
 * Тестова функція для перевірки відправки email
 * Використовуйте цю функцію для тестування перед розгортанням
 */
function testEmail() {
  try {
    sendCourseEmail(
      'test@example.com', // Замініть на ваш тестовий email
      'Тестовий курс',
      'https://your-course-platform.com/test-course'
    );
    Logger.log('Тестовий email відправлено успішно!');
  } catch (error) {
    Logger.log('Помилка тестового email: ' + error.toString());
  }
}

/**
 * Функція для обробки GET запитів (опціонально)
 * Може бути корисною для перевірки статусу скрипта
 */
function doGet(e) {
  try {
    Logger.log('=== ОБРОБКА GET ЗАПИТУ ===');
    Logger.log('Параметри: ' + JSON.stringify(e.parameter));
    
    // Якщо є параметри email та courseLink, відправляємо email
    if (e.parameter && e.parameter.email && e.parameter.courseLink) {
      var email = (e.parameter.email || "").trim();
      var courseLink = (e.parameter.courseLink || "").trim();
      var courseName = (e.parameter.courseName || "").trim();
      
      Logger.log('Відправка email через GET: ' + email);
      
      // Валідація email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailRegex.test(email) && courseLink) {
        var subject = courseName ? ('Доступ до курсу - ' + courseName) : 'Доступ до курсу - Навчальний Центр';
        var htmlBody = EMAIL_TEMPLATE.body(courseName || 'Курс', courseLink);
        
        MailApp.sendEmail({
          to: email,
          subject: subject,
          htmlBody: htmlBody
        });
        
        Logger.log('✅ Email успішно відправлено через GET на: ' + email);
        
        return ContentService.createTextOutput(JSON.stringify({
          ok: true,
          message: 'Email відправлено успішно'
        })).setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    // Якщо немає параметрів для відправки, повертаємо статус
    return ContentService.createTextOutput(JSON.stringify({
      status: 'active',
      message: 'Google Apps Script працює',
      timestamp: new Date().toISOString()
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    Logger.log('❌ Помилка обробки GET запиту: ' + String(err));
    return ContentService.createTextOutput(JSON.stringify({
      ok: false,
      error: String(err)
    })).setMimeType(ContentService.MimeType.JSON);
  }
}













