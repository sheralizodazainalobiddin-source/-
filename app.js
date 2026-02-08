// app.js - Frontend Application

// API Configuration
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000/api' 
    : '/api';

// Telegram WebApp
const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

// Global State
let currentUser = null;
let vitalsData = [];
let mealsData = [];
let medicineData = [];

// Pathologies Database
const pathologies = [
    {
        name: "Гипертония",
        description: "Повышенное артериальное давление",
        symptoms: "Головная боль, головокружение, одышка, носовые кровотечения, шум в ушах",
        causes: "Хронический стресс, избыточный вес, курение, злоупотребление алкоголем, наследственность, недостаток физической активности",
        treatment: "Изменение образа жизни (диета DASH, снижение соли), регулярные физические упражнения, антигипертензивные препараты (ингибиторы АПФ, бета-блокаторы), контроль веса"
    },
    {
        name: "Гипотония",
        description: "Пониженное артериальное давление",
        symptoms: "Слабость, головокружение, обмороки, утомляемость, потемнение в глазах, холодные конечности",
        causes: "Обезвоживание, беременность, заболевания сердца, эндокринные нарушения, длительный постельный режим, некоторые лекарства",
        treatment: "Увеличение потребления жидкости и соли, компрессионное белье, физические упражнения, медикаменты (мидодрин, флудрокортизон)"
    },
    {
        name: "Тахикардия",
        description: "Учащенное сердцебиение",
        symptoms: "Частый пульс (>100 уд/мин), ощущение сердцебиения, одышка, головокружение, боль в груди, слабость",
        causes: "Стресс, анемия, гипертиреоз, лихорадка, интенсивные физические нагрузки, употребление кофеина, заболевания сердца",
        treatment: "Лечение основного заболевания, бета-блокаторы, антиаритмические препараты, абляция, имплантация кардиостимулятора в тяжелых случаях"
    },
    {
        name: "Брадикардия",
        description: "Замедленное сердцебиение",
        symptoms: "Редкий пульс (<60 уд/мин), слабость, утомляемость, обмороки, головокружение, одышка при нагрузке",
        causes: "Заболевания сердца, гипотиреоз, электролитный дисбаланс, некоторые лекарства (бета-блокаторы), старение",
        treatment: "Лечение причины, отмена провоцирующих лекарств, имплантация кардиостимулятора при выраженной брадикардии"
    },
    {
        name: "Гипоксия",
        description: "Недостаток кислорода в тканях",
        symptoms: "Одышка, синюшность кожи и слизистых, спутанность сознания, учащенное дыхание, тахикардия, головная боль",
        causes: "ХОБЛ, астма, пневмония, сердечная недостаточность, анемия, пребывание на большой высоте, отравление угарным газом",
        treatment: "Кислородная терапия, лечение основного заболевания, бронхолитики, противовоспалительные препараты"
    },
    {
        name: "Анемия",
        description: "Снижение уровня гемоглобина в крови",
        symptoms: "Бледность кожи, слабость, быстрая утомляемость, одышка, головокружение, ломкость ногтей, выпадение волос",
        causes: "Дефицит железа, витамина B12, фолиевой кислоты, хронические заболевания, кровопотеря, гемолиз",
        treatment: "Препараты железа (феррум лек, сорбифер), витамин B12, фолиевая кислота, лечение причины анемии, в тяжелых случаях - переливание крови"
    },
    {
        name: "Сахарный диабет",
        description: "Нарушение обмена глюкозы",
        symptoms: "Повышенная жажда, частое мочеиспускание, потеря веса, утомляемость, медленное заживление ран, нечеткость зрения",
        causes: "Недостаток инсулина (1 тип), инсулинорезистентность (2 тип), генетическая предрасположенность, ожирение, малоподвижный образ жизни",
        treatment: "Диета с ограничением углеводов, регулярные физические нагрузки, инсулинотерапия (1 тип), сахароснижающие препараты (метформин, глибенкламид)"
    },
    {
        name: "Бронхиальная астма",
        description: "Хроническое воспаление дыхательных путей",
        symptoms: "Приступы одышки, свистящее дыхание, кашель (особенно ночью), стеснение в груди, затрудненный выдох",
        causes: "Аллергены (пыльца, пыль, шерсть), респираторные инфекции, физическая нагрузка, холодный воздух, стресс, табачный дым",
        treatment: "Бронхолитики (сальбутамол, беродуал), ингаляционные кортикостероиды, антилейкотриеновые препараты, избегание триггеров"
    },
    {
        name: "Мигрень",
        description: "Сильная пульсирующая головная боль",
        symptoms: "Интенсивная односторонняя головная боль, тошнота, рвота, светобоязнь, звукобоязнь, аура (зрительные нарушения)",
        causes: "Генетическая предрасположенность, гормональные изменения, стресс, определенные продукты (сыр, шоколад, алкоголь), недосыпание",
        treatment: "НПВП (ибупрофен, напроксен), триптаны (суматриптан), профилактические препараты (бета-блокаторы, антидепрессанты), ботулотоксин"
    },
    {
        name: "Гастрит",
        description: "Воспаление слизистой оболочки желудка",
        symptoms: "Боль в верхней части живота, тошнота, вздутие, отрыжка, потеря аппетита, чувство переполнения после еды",
        causes: "Инфекция Helicobacter pylori, длительный прием НПВП, алкоголь, стресс, аутоиммунные нарушения",
        treatment: "Ингибиторы протонной помпы (омепразол, пантопразол), антациды, антибиотики при H. pylori, диета (исключение острого, жирного)"
    },
    {
        name: "Остеоартрит",
        description: "Дегенеративное заболевание суставов",
        symptoms: "Боль в суставах, скованность (особенно утром), хруст при движении, ограничение подвижности, отек",
        causes: "Старение, избыточный вес, травмы суставов, повторяющиеся нагрузки, генетическая предрасположенность",
        treatment: "НПВП, хондропротекторы (глюкозамин, хондроитин), физиотерапия, снижение веса, инъекции гиалуроновой кислоты, эндопротезирование"
    },
    {
        name: "Депрессия",
        description: "Психическое расстройство с постоянным снижением настроения",
        symptoms: "Подавленное настроение, потеря интереса к жизни, нарушения сна, изменение аппетита, усталость, чувство вины, суицидальные мысли",
        causes: "Биохимический дисбаланс, генетика, хронический стресс, травматические события, хронические заболевания",
        treatment: "Антидепрессанты (СИОЗС, СИОЗСН), психотерапия (КПТ), физические упражнения, светотерапия, в тяжелых случаях - ЭСТ"
    }
];

// ==================== INITIALIZATION ====================

async function init() {
    try {
        // Получение данных пользователя
        const initData = tg.initData;
        
        if (!initData) {
            showToast('Ошибка авторизации', 'error');
            return;
        }

        // Загрузка профиля
        const profile = await apiRequest('/user/profile', 'GET', null, initData);
        currentUser = profile.user;
        
        // Обновление UI
        updateUserProfile();
        
        // Загрузка статистики
        await loadStats();
        
        // Загрузка данных для текущей вкладки
        await loadVitals();
        displayPathologies();
        
        // Скрыть загрузку
        document.getElementById('loadingScreen').style.display = 'none';
        document.getElementById('app').style.display = 'block';
        
    } catch (error) {
        console.error('Init error:', error);
        showToast('Ошибка инициализации: ' + error.message, 'error');
        
        // Показать приложение даже при ошибке (для тестирования)
        document.getElementById('loadingScreen').style.display = 'none';
        document.getElementById('app').style.display = 'block';
        
        // Заглушка для теста без сервера
        currentUser = {
            firstName: 'Тестовый',
            lastName: 'Пользователь',
            username: 'testuser'
        };
        updateUserProfile();
    }
}

// ==================== API FUNCTIONS ====================

async function apiRequest(endpoint, method = 'GET', data = null, initData = null) {
    const headers = {
        'Content-Type': 'application/json',
    };
    
    if (initData) {
        headers['X-Telegram-Init-Data'] = initData;
    } else if (tg.initData) {
        headers['X-Telegram-Init-Data'] = tg.initData;
    }
    
    const options = {
        method,
        headers,
    };
    
    if (data && method !== 'GET') {
        options.body = JSON.stringify(data);
    }
    
    const response = await fetch(`${API_URL}${endpoint}`, options);
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Ошибка сервера');
    }
    
    return await response.json();
}

// ==================== UI FUNCTIONS ====================

function updateUserProfile() {
    if (!currentUser) return;
    
    const fullName = `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim();
    document.getElementById('userName').textContent = fullName || 'Пользователь';
    
    const statusText = currentUser.username ? `@${currentUser.username}` : 'Активен';
    document.getElementById('userStatus').textContent = statusText;
    
    if (currentUser.firstName) {
        const initial = currentUser.firstName.charAt(0).toUpperCase();
        document.getElementById('userAvatar').textContent = initial;
    }
}

async function loadStats() {
    try {
        const response = await apiRequest('/stats');
        
        if (response.success) {
            document.getElementById('statsVitals').textContent = response.stats.vitalsCount || 0;
            document.getElementById('statsMeals').textContent = response.stats.mealsCount || 0;
            document.getElementById('statsMeds').textContent = response.stats.medicinesCount || 0;
        }
    } catch (error) {
        console.error('Stats error:', error);
    }
}

function switchTab(tabName) {
    // Обновить табы
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
    
    // Загрузить данные
    if (tabName === 'monitoring') {
        loadVitals();
    } else if (tabName === 'pathology') {
        displayPathologies();
    } else if (tabName === 'nutrition') {
        loadMeals();
    } else if (tabName === 'medicine') {
        loadMedicine();
    }
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ==================== VITALS ====================

async function addVitals() {
    const sys = document.getElementById('pressureSys').value;
    const dia = document.getElementById('pressureDia').value;
    const pulse = document.getElementById('pulse').value;
    const oxygen = document.getElementById('oxygen').value;
    const breathing = document.getElementById('breathing').value;
    const notes = document.getElementById('vitalsNotes').value;
    
    if (!sys || !dia || !pulse || !oxygen || !breathing) {
        showToast('Заполните все обязательные поля', 'error');
        return;
    }
    
    try {
        const response = await apiRequest('/vitals', 'POST', {
            pressureSys: parseInt(sys),
            pressureDia: parseInt(dia),
            pulse: parseInt(pulse),
            oxygen: parseInt(oxygen),
            breathing: parseInt(breathing),
            notes: notes
        });
        
        if (response.success) {
            showToast('Показатели сохранены!', 'success');
            
            // Очистка полей
            document.getElementById('pressureSys').value = '';
            document.getElementById('pressureDia').value = '';
            document.getElementById('pulse').value = '';
            document.getElementById('oxygen').value = '';
            document.getElementById('breathing').value = '';
            document.getElementById('vitalsNotes').value = '';
            
            // Обновление данных
            await loadVitals();
            await loadStats();
            
            // Вибрация
            tg.HapticFeedback.notificationOccurred('success');
        }
    } catch (error) {
        showToast('Ошибка: ' + error.message, 'error');
        tg.HapticFeedback.notificationOccurred('error');
    }
}

async function loadVitals() {
    try {
        const response = await apiRequest('/vitals?limit=20');
        
        if (response.success) {
            vitalsData = response.data;
            displayVitals();
        }
    } catch (error) {
        console.error('Load vitals error:', error);
        displayVitals();
    }
}

function displayVitals() {
    const container = document.getElementById('vitalsHistory');
    
    if (vitalsData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📊</div>
                <div class="empty-state-text">Пока нет записей измерений</div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = vitalsData.map(v => {
        const date = new Date(v.createdAt);
        return `
            <div class="record">
                <button class="delete-btn" onclick="deleteVital('${v._id}')">×</button>
                <div class="record-header">
                    <span class="record-title">Измерение</span>
                    <span class="record-date">${formatDate(date)}</span>
                </div>
                <div class="record-values">
                    <div class="record-value">💓 Давление: <strong>${v.pressureSys}/${v.pressureDia}</strong></div>
                    <div class="record-value">❤️ Пульс: <strong>${v.pulse}</strong></div>
                    <div class="record-value">🫁 Кислород: <strong>${v.oxygen}%</strong></div>
                    <div class="record-value">🌬️ Дыхание: <strong>${v.breathing}</strong></div>
                </div>
                ${v.notes ? `<div style="margin-top: 10px; font-size: 13px; color: var(--text-light);">💬 ${v.notes}</div>` : ''}
            </div>
        `;
    }).join('');
}

async function deleteVital(id) {
    if (!confirm('Удалить эту запись?')) return;
    
    try {
        await apiRequest(`/vitals/${id}`, 'DELETE');
        showToast('Запись удалена', 'success');
        await loadVitals();
        await loadStats();
    } catch (error) {
        showToast('Ошибка удаления', 'error');
    }
}

// ==================== PATHOLOGIES ====================

function displayPathologies() {
    const container = document.getElementById('pathologyList');
    container.innerHTML = pathologies.map(p => `
        <div class="pathology-card" onclick="showPathology('${p.name}')">
            <h4>${p.name}</h4>
            <p>${p.description}</p>
        </div>
    `).join('');
}

function filterPathologies() {
    const search = document.getElementById('searchPath').value.toLowerCase();
    const filtered = pathologies.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.description.toLowerCase().includes(search) ||
        p.symptoms.toLowerCase().includes(search)
    );
    
    const container = document.getElementById('pathologyList');
    container.innerHTML = filtered.map(p => `
        <div class="pathology-card" onclick="showPathology('${p.name}')">
            <h4>${p.name}</h4>
            <p>${p.description}</p>
        </div>
    `).join('');
}

function showPathology(name) {
    const pathology = pathologies.find(p => p.name === name);
    document.getElementById('modalTitle').textContent = pathology.name;
    document.getElementById('modalBody').innerHTML = `
        <p><strong>Описание</strong><br>${pathology.description}</p>
        <p><strong>Симптомы</strong><br>${pathology.symptoms}</p>
        <p><strong>Причины</strong><br>${pathology.causes}</p>
        <p><strong>Лечение</strong><br>${pathology.treatment}</p>
        <p style="margin-top: 20px; padding: 12px; background: var(--bg); border-radius: 8px; color: var(--text-light); font-size: 13px;">
            ⚠️ Эта информация носит справочный характер. Для диагностики и лечения обязательно обратитесь к врачу.
        </p>
    `;
    document.getElementById('pathModal').classList.add('active');
    tg.HapticFeedback.impactOccurred('light');
}

function closeModal() {
    document.getElementById('pathModal').classList.remove('active');
}

// ==================== MEALS ====================

async function addMeal() {
    const time = document.getElementById('mealTime').value;
    const desc = document.getElementById('mealDesc').value;
    const cal = document.getElementById('mealCal').value;
    
    if (!time || !desc || !cal) {
        showToast('Заполните все поля', 'error');
        return;
    }
    
    try {
        const response = await apiRequest('/meals', 'POST', {
            time: time,
            description: desc,
            calories: parseInt(cal)
        });
        
        if (response.success) {
            showToast('Прием пищи добавлен!', 'success');
            
            document.getElementById('mealTime').value = '';
            document.getElementById('mealDesc').value = '';
            document.getElementById('mealCal').value = '';
            
            await loadMeals();
            await loadStats();
            
            tg.HapticFeedback.notificationOccurred('success');
        }
    } catch (error) {
        showToast('Ошибка: ' + error.message, 'error');
        tg.HapticFeedback.notificationOccurred('error');
    }
}

async function loadMeals() {
    try {
        const response = await apiRequest('/meals');
        
        if (response.success) {
            mealsData = response.data;
            document.getElementById('totalCal').textContent = response.totalCalories || 0;
            displayMeals();
        }
    } catch (error) {
        console.error('Load meals error:', error);
        displayMeals();
    }
}

function displayMeals() {
    const container = document.getElementById('mealHistory');
    
    if (mealsData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽</div>
                <div class="empty-state-text">Сегодня нет записей</div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = mealsData.map(m => `
        <div class="record">
            <button class="delete-btn" onclick="deleteMeal('${m._id}')">×</button>
            <div class="record-header">
                <span class="record-title">⏰ ${m.time}</span>
                <span style="color: var(--primary); font-weight: 600;">🔥 ${m.calories} ккал</span>
            </div>
            <div style="margin-top: 8px; font-size: 14px;">${m.description}</div>
        </div>
    `).join('');
}

async function deleteMeal(id) {
    if (!confirm('Удалить эту запись?')) return;
    
    try {
        await apiRequest(`/meals/${id}`, 'DELETE');
        showToast('Запись удалена', 'success');
        await loadMeals();
        await loadStats();
    } catch (error) {
        showToast('Ошибка удаления', 'error');
    }
}

// ==================== MEDICINE ====================

async function addMedicine() {
    const name = document.getElementById('medName').value;
    const dose = document.getElementById('medDose').value;
    const time = document.getElementById('medTime').value;
    const notes = document.getElementById('medNotes').value;
    
    if (!name || !dose || !time) {
        showToast('Заполните обязательные поля', 'error');
        return;
    }
    
    try {
        const response = await apiRequest('/medicines', 'POST', {
            name: name,
            dose: dose,
            time: time,
            notes: notes
        });
        
        if (response.success) {
            showToast('Лекарство добавлено!', 'success');
            
            document.getElementById('medName').value = '';
            document.getElementById('medDose').value = '';
            document.getElementById('medTime').value = '';
            document.getElementById('medNotes').value = '';
            
            await loadMedicine();
            await loadStats();
            
            tg.HapticFeedback.notificationOccurred('success');
        }
    } catch (error) {
        showToast('Ошибка: ' + error.message, 'error');
        tg.HapticFeedback.notificationOccurred('error');
    }
}

async function loadMedicine() {
    try {
        const response = await apiRequest('/medicines?limit=20');
        
        if (response.success) {
            medicineData = response.data;
            displayMedicine();
        }
    } catch (error) {
        console.error('Load medicine error:', error);
        displayMedicine();
    }
}

function displayMedicine() {
    const container = document.getElementById('medHistory');
    
    if (medicineData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">💊</div>
                <div class="empty-state-text">Пока нет записей</div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = medicineData.map(m => {
        const date = new Date(m.date);
        return `
            <div class="record">
                <button class="delete-btn" onclick="deleteMedicine('${m._id}')">×</button>
                <div class="record-header">
                    <span class="record-title">💊 ${m.name}</span>
                    <span class="record-date">${formatDate(date)}</span>
                </div>
                <div style="margin-top: 8px;">
                    <div style="font-size: 14px; margin-bottom: 5px;"><strong>Доза:</strong> ${m.dose}</div>
                    <div style="font-size: 14px; color: var(--text-light);"><strong>Время:</strong> ${m.time}</div>
                    ${m.notes ? `<div style="margin-top: 8px; font-size: 13px; color: var(--text-light);">💬 ${m.notes}</div>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

async function deleteMedicine(id) {
    if (!confirm('Удалить эту запись?')) return;
    
    try {
        await apiRequest(`/medicines/${id}`, 'DELETE');
        showToast('Запись удалена', 'success');
        await loadMedicine();
        await loadStats();
    } catch (error) {
        showToast('Ошибка удаления', 'error');
    }
}

// ==================== UTILITIES ====================

function formatDate(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Только что';
    if (minutes < 60) return `${minutes} мин назад`;
    if (hours < 24) return `${hours} ч назад`;
    if (days < 7) return `${days} дн назад`;
    
    return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ==================== START ====================

// Закрыть модалку при клике вне её
document.getElementById('pathModal').addEventListener('click', (e) => {
    if (e.target.id === 'pathModal') {
        closeModal();
    }
});

// Инициализация при загрузке
init();
