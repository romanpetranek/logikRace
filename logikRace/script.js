// Змінна для збереження ціни обраного пакета
let currentPrice = 0;

/**
 * Функція вибору місії
 * @param {string} name - Назва місії
 * @param {number} price - Ціна місії
 */
function selectMission(name, price) {
    console.log("System initialization. Mission " + name + " accepted.");
    
    // Зберігаємо ціну
    currentPrice = price;
    
    // Оновлюємо поле вводу
    const displayField = document.getElementById('missionDisplay');
    displayField.value = "AUTHORIZED: " + name.toUpperCase();
    displayField.style.borderColor = "#ff4d00";
    
    // Оновлюємо калькулятор
    calculate();
    
    // Скрол до форми
    document.getElementById('configurator').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Розрахунок загальної вартості
 */
function calculate() {
    const paxInput = document.getElementById('pax');
    const totalDisplay = document.getElementById('total-val');
    
    // Отримуємо кількість пасажирів (мінімум 1)
    let pax = parseInt(paxInput.value);
    if (isNaN(pax) || pax < 1) pax = 1;

    const total = currentPrice * pax;
    
    // Анімоване оновлення цифр (для "дорослого" вигляду)
    if (total > 0) {
        animateValue(totalDisplay, total);
    } else {
        totalDisplay.innerText = '$0';
    }
}

/**
 * Анімація лічильника цифр
 */
function animateValue(obj, value) {
    let current = 0;
    const step = value / 30; // 30 кадрів
    
    const interval = setInterval(() => {
        current += step;
        if (current >= value) {
            // Фінальне форматування ціни (наприклад, $2,400,000)
            obj.innerText = '$' + value.toLocaleString();
            clearInterval(interval);
        } else {
            obj.innerText = '$' + Math.round(current).toLocaleString();
        }
    }, 20); // 20 мс
}

/**
 * Кнопка підтвердження протоколу
 */
function confirmProtocol() {
    const name = document.getElementById('userName').value;
    const mission = document.getElementById('missionDisplay').value;
    const btn = document.getElementById('confirmBtn');

    if (!name || currentPrice === 0) {
        alert("CRITICAL ERROR: Введіть ім'я та оберіть пакет місії.");
        return;
    }

    // Імітація роботи системи
    btn.innerText = "AUTHENTICATING...";
    btn.style.opacity = "0.7";
    
    setTimeout(() => {
        alert(`LAUNCH PROTOCOL INITIATED.\nКандидат: ${name.toUpperCase()}\nСтатус місії: ${mission}`);
        btn.innerText = "MISSION SECURED";
        btn.style.background = "#00ff41";
    }, 2000);
}