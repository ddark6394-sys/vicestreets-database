/* ==========================================================================
   VICE STREETS RP - APP DATABASE LOGIC & SECURITY SECURITY SYSTEM
   ========================================================================== */

// 1. DATABASE RECORD SETS WITH LOCAL IMAGE PATHS
const DATABASE = {
    // Items Section
    items: [
        {
            id: 'item_vest',
            name: 'Бронежилетка',
            category: 'Екипировка',
            description: 'Тежка тактическа бронежилетка. Осигурява 100% защита срещу леки и средни огнестрелни оръжия.',
            emoji: '🦺',
            image: 'images/item_vest.png',
            weight: '3.5 kg',
            price: '7,500 $',
            legal: 'Легално (за охранители/полиция)'
        },
        {
            id: 'item_phone',
            name: 'Смартфон',
            category: 'Комуникация',
            description: 'Модерен смартфон с инсталирани приложения за разговори, съобщения, банкови преводи и GPS навигация.',
            emoji: '📱',
            image: 'images/item_phone.png',
            weight: '0.2 kg',
            price: '800 $',
            legal: 'Легално'
        },
        {
            id: 'item_medkit',
            name: 'Медицински Комплект',
            category: 'Медикаменти',
            description: 'Професионален комплект за оказване на първа помощ. Напълно възстановява здравето на пострадал гражданин.',
            emoji: '🩹',
            image: 'images/item_medkit.png',
            weight: '0.8 kg',
            price: '1,200 $',
            legal: 'Легално'
        },
        {
            id: 'item_lockpick',
            name: 'Шперц',
            category: 'Инструменти',
            description: 'Нелегален метален инструмент, специално изработен за разбиване на автоключалки и стартери на превозни средства.',
            emoji: '🔑',
            image: 'images/item_lockpick.png',
            weight: '0.1 kg',
            price: '2,500 $',
            legal: 'НЕЛЕГАЛНО'
        },
        {
            id: 'item_sandwich',
            name: 'Сандвич с Пиле',
            category: 'Храна',
            description: 'Прясно приготвен сандвич. Възстановява 35% от нивата на глад в тялото.',
            emoji: '🥪',
            image: 'images/item_sandwich.png',
            weight: '0.3 kg',
            price: '15 $',
            legal: 'Легално'
        },
        {
            id: 'item_water',
            name: 'Минерална Вода',
            category: 'Напитки',
            description: 'Бутилка изворна минерална вода от планината Чилиад. Възстановява 40% от дехидратацията.',
            emoji: '💧',
            image: 'images/item_water.png',
            weight: '0.5 kg',
            price: '10 $',
            legal: 'Легално'
        },
        {
            id: 'item_repairkit',
            name: 'Кутия с Инструменти',
            category: 'Инструменти',
            description: 'Професионални инструменти за ремонт. Използва се за отстраняване на щети по двигателя и каросерията на колите.',
            emoji: '🛠️',
            image: 'images/item_repairkit.png',
            weight: '4.0 kg',
            price: '1,500 $',
            legal: 'Легално'
        },
        {
            id: 'item_weed',
            name: 'Канабис (10g)',
            category: 'Наркотици',
            description: 'Опакован сух канабис. Предизвиква лек халюциногенен ефект и намалява нивата на стрес в играта.',
            emoji: '🌿',
            image: 'images/item_weed.png',
            weight: '0.1 kg',
            price: '300 $ (Черен пазар)',
            legal: 'НЕЛЕГАЛНО'
        }
    ],

    // Weapons Section
    weapons: [
        {
            id: 'wpn_pistol',
            name: 'Combat Pistol',
            category: 'Пистолети',
            description: 'Надежден полуавтоматичен пистолет, калибър 9мм. Стандартно оборудване за полицейските патрули.',
            emoji: '🔫',
            image: 'images/wpn_pistol.png',
            ammo: '9mm Parabellum',
            price: '15,000 $',
            stats: {
                damage: 35,
                fireRate: 60,
                accuracy: 75,
                range: 45
            }
        },
        {
            id: 'wpn_smg',
            name: 'Micro SMG',
            category: 'Леки Автомати',
            description: 'Изключително компактно автоматично оръжие с много висока скорострелност, идеално за близък бой от кола.',
            emoji: '🔫',
            image: 'images/wpn_smg.png',
            ammo: '9mm Auto',
            price: '45,000 $',
            stats: {
                damage: 45,
                fireRate: 85,
                accuracy: 50,
                range: 40
            }
        },
        {
            id: 'wpn_carbine',
            name: 'Carbine Rifle',
            category: 'Щурмови Пушки',
            description: 'Модерна тактическа карабина, предлагаща страхотен баланс между щети, обсег и контрол на отката.',
            emoji: '🔫',
            image: 'images/wpn_carbine.png',
            ammo: '5.56x45mm NATO',
            price: '120,000 $',
            stats: {
                damage: 72,
                fireRate: 70,
                accuracy: 85,
                range: 80
            }
        },
        {
            id: 'wpn_switchblade',
            name: 'Джобно Ножче',
            category: 'Хладни Оръжия',
            description: 'Лесно за криене хладно оръжие с автоматично отваряне. Използва се за тихи нападения.',
            emoji: '🔪',
            image: 'images/wpn_switchblade.png',
            ammo: 'Няма',
            price: '1,200 $',
            stats: {
                damage: 20,
                fireRate: 30,
                accuracy: 90,
                range: 5
            }
        },
        {
            id: 'wpn_heavy_sniper',
            name: 'Heavy Sniper',
            category: 'Снайпери',
            description: 'Снайперска винтовка с голям калибър. Пробива лека бронетехника и неутрализира мишени от екстремни дистанции.',
            emoji: '🎯',
            image: 'images/wpn_heavy_sniper.png',
            ammo: '.50 BMG',
            price: '380,000 $',
            stats: {
                damage: 98,
                fireRate: 12,
                accuracy: 98,
                range: 99
            }
        },
        {
            id: 'wpn_pumpshotgun',
            name: 'Pump Shotgun',
            category: 'Помпи',
            description: 'Помпена гладкоцевна пушка. Унищожителна сила на близко разстояние с широк разсейващ ефект.',
            emoji: '💥',
            image: 'images/wpn_pumpshotgun.png',
            ammo: '12 Gauge Shells',
            price: '65,000 $',
            stats: {
                damage: 85,
                fireRate: 20,
                accuracy: 40,
                range: 25
            }
        }
    ],

    // Scripts Section
    scripts: [
        {
            id: 'scr_banking',
            name: 'vr_banking',
            category: 'Икономика',
            description: 'Собствен скрипт за банкова система. Предоставя детайлен и модерен интерфейс на банкомати и банкови клонове.',
            emoji: '💳',
            image: 'images/scr_banking.png',
            price: 'Вградена система',
            features: [
                'Динамично отваряне на лични, спестовни и семейни сметки',
                'Преводи по IBAN с вътрешнобанкова такса и поддръжка на имена',
                'Детайлна история (лог) на последните 50 транзакции',
                'Система за кредит, разсрочено плащане и автоматични данъци'
            ]
        },
        {
            id: 'scr_fishing',
            name: 'vr_fishing',
            category: 'Работи',
            description: 'Интерактивно хоби и професия за риболов. Играчите могат да купуват стръв, да наемат лодки и да печелят пари.',
            emoji: '🎣',
            image: 'images/scr_fishing.png',
            price: 'Вградена система',
            features: [
                'Уникална мини-игра с натискане на клавиши за улавяне на рибата',
                'Над 15 вида риби (обикновени, средни, редки и легендарни)',
                'Специален пазар с променливи цени на купувача в реално време',
                'Нива на опит (XP) - по-високите нива дават по-редки риби'
            ]
        },
        {
            id: 'scr_crafting',
            name: 'vs_crafting',
            category: 'Дейности',
            description: 'Мащабна крафтинг система, разположена в скрити фабрики и лаборатории из картата.',
            emoji: '🛠️',
            image: 'images/scr_crafting.png',
            price: 'Вградена система',
            features: [
                'Сглобяване на оръжия, патрони и ценни нелегални предмети',
                'Опашка за производство - предметите изискват време за изработка',
                'Крафтинг нива и специални чертежи (Blueprints), намиращи се в обири',
                'Конфигурация за изискване на специфични инструменти'
            ]
        },
        {
            id: 'scr_scoreboard',
            name: 'vr-scoreboard',
            category: 'Интерфейс',
            description: 'Стилен интерактивен списък с играчи, изцяло спазващ дизайна на Vice Streets RP.',
            emoji: '📊',
            image: 'images/scr_scoreboard.png',
            price: 'Вградена система',
            features: [
                'Секция със заети длъжности в реално време (EMS, LSPD, Механици)',
                'Показване на личен ID номер, Ping и общо изиграно време',
                'Вграден списък с активни администратори за бързи репорти',
                'Оптимизиран код за ниска консумация на FPS (0.01 ms)'
            ]
        }
    ],

    // Characters Section
    characters: [
        {
            id: 'char_miro',
            name: 'Димитър "Миро" Колев',
            category: 'Основатели',
            description: 'Главен администратор и софтуерен разработчик на Vice Streets RP. Отговаря за стабилността на системите и новите скриптове.',
            emoji: '🕶️',
            image: 'images/char_miro.png',
            faction: 'Администрация',
            rank: 'Founder & Developer',
            status: 'Активен'
        },
        {
            id: 'char_martin',
            name: 'Мартин Иванов',
            category: 'Държавни Служители',
            description: 'Началник на полицейското управление (LSPD). Известен със своята безкомпромисна борба срещу уличната престъпност.',
            emoji: '👮',
            image: 'images/char_martin.png',
            faction: 'Los Santos Police Dept.',
            rank: 'Chief of Police',
            status: 'Активен'
        },
        {
            id: 'char_elena',
            name: 'Д-р Елена Георгиева',
            category: 'Държавни Служители',
            description: 'Началник на Бърза Помощ (EMS). Специалист по спешна медицина, организира обучителните лагери за парамедици.',
            emoji: '👩‍⚕️',
            image: 'images/char_elena.png',
            faction: 'Emergency Medical Services',
            rank: 'EMS Director',
            status: 'Активен'
        },
        {
            id: 'char_capo',
            name: 'Виктор "Капо" Дон',
            category: 'Криминални лидери',
            description: 'Влиятелен бизнесмен в Южен Лос Сантос, за когото се твърди, че контролира разпространението на оръжия в гетата.',
            emoji: '🕴️',
            image: 'images/char_capo.png',
            faction: 'Underground Syndicate',
            rank: 'Don / Boss',
            status: 'Издирван'
        }
    ],

    // Cars Section
    cars: [
        {
            id: 'car_elegy',
            name: 'Elegy Retro Custom',
            category: 'Спортни',
            description: 'Легендарен японски спортен автомобил. Изключително предпочитан за дрифт заради перфектното разпределение на теглото.',
            emoji: '🏎️',
            image: 'images/car_elegy.png',
            price: '180,000 $',
            class: 'Sports (A class)',
            stats: {
                speed: 85,
                traction: 90,
                braking: 78,
                handling: 88
            }
        },
        {
            id: 'car_interceptor',
            name: 'Police Interceptor',
            category: 'Държавни',
            description: 'Полицейски патрулен автомобил с модифициран V8 двигател. Предназначен само за високоскоростни преследвания.',
            emoji: '🚓',
            image: 'images/car_interceptor.png',
            price: 'Не се продава (Служебен)',
            class: 'Emergency (S class)',
            stats: {
                speed: 88,
                traction: 86,
                braking: 89,
                handling: 84
            }
        },
        {
            id: 'car_sultan',
            name: 'Karin Sultan RS',
            category: 'Спортни',
            description: 'Тунингован звяр със задвижване 4х4. Показва фантастични резултати както на асфалт, така и по прашните офроуд пътеки.',
            emoji: '🚗',
            image: 'images/car_sultan.png',
            price: '240,000 $',
            class: 'Sports (A class)',
            stats: {
                speed: 86,
                traction: 94,
                braking: 82,
                handling: 86
            }
        },
        {
            id: 'car_tempesta',
            name: 'Pegassi Tempesta',
            category: 'Суперколи',
            description: 'Суперспортен луксозен автомобил. Изключително бързо ускорение от 0 до 100 км/ч с агресивен външен вид.',
            emoji: '🏎️',
            image: 'images/car_tempesta.png',
            price: '1,150,000 $',
            class: 'Supercar (S+ class)',
            stats: {
                speed: 97,
                traction: 92,
                braking: 90,
                handling: 91
            }
        },
        {
            id: 'car_bmwm5',
            name: 'BMW M5 F90',
            category: 'Вносни (Импорт)',
            description: 'Луксозен седан с огромен комфорт и мощност. Едно от най-бързите ежедневни превозни средства в града.',
            emoji: '🚘',
            image: 'images/car_bmwm5.png',
            price: '650,000 $',
            class: 'Import (S class)',
            stats: {
                speed: 92,
                traction: 88,
                braking: 85,
                handling: 87
            }
        }
    ]
};

// 2. DOM ELEMENTS STATE
let activeSection = null; // 'items', 'weapons', 'scripts', 'characters', 'cars'
let activeSearchQuery = '';

// DOM Queries
const homeView = document.getElementById('home-view');
const dataView = document.getElementById('data-view');
const cardsContainer = document.getElementById('cards-container');
const currentSectionTitle = document.getElementById('current-section-title');
const currentSectionCount = document.getElementById('current-section-count');
const dbSearchInput = document.getElementById('db-search-input');

// Header and Dropdown
const dropdownContainer = document.getElementById('sections-dropdown-container');
const dropdownTriggerBtn = document.getElementById('dropdown-trigger-btn');
const dropdownItems = document.querySelectorAll('.dropdown-item');
const navHomeBtn = document.getElementById('nav-home-btn');
const serverLogo = document.getElementById('server-logo');
const navLinks = document.getElementById('nav-links');
const mobileHamburgerBtn = document.getElementById('mobile-hamburger-btn');

// Modal
const detailModal = document.getElementById('detail-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const detailModalBody = document.getElementById('detail-modal-body');

// Home page previews
const homeExploreBtn = document.getElementById('hero-explore-btn');
const previewCards = document.querySelectorAll('.preview-card');

// 3. PAGE VIEW TOGGLES
function showHome() {
    activeSection = null;
    activeSearchQuery = '';
    dbSearchInput.value = '';
    
    // UI state
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    navHomeBtn.classList.add('active');
    
    dataView.classList.add('hidden');
    homeView.classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showSection(sectionName) {
    if (!DATABASE[sectionName]) return;
    
    activeSection = sectionName;
    activeSearchQuery = '';
    dbSearchInput.value = '';
    
    // Update active nav styles
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    dropdownTriggerBtn.classList.add('active');
    
    // Update titles
    const BulgarianTitles = {
        items: '// ПРЕДМЕТИ',
        weapons: '// ОРЪЖИЯ',
        scripts: '// СКРИПТОВЕ',
        characters: '// ПЕРСОНАЖИ',
        cars: '// КОЛИ'
    };
    currentSectionTitle.textContent = BulgarianTitles[sectionName] || sectionName.toUpperCase();
    
    // Switch views
    homeView.classList.add('hidden');
    dataView.classList.remove('hidden');
    
    // Render and count
    renderCards();
    
    // Scroll to content
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 4. RENDERING ENGINE
function renderCards() {
    if (!activeSection) return;
    
    let dataset = DATABASE[activeSection];
    
    // Apply search filter if query is present
    if (activeSearchQuery.trim() !== '') {
        const query = activeSearchQuery.toLowerCase();
        dataset = dataset.filter(item => {
            return (
                item.name.toLowerCase().includes(query) ||
                (item.category && item.category.toLowerCase().includes(query)) ||
                (item.description && item.description.toLowerCase().includes(query)) ||
                (item.faction && item.faction.toLowerCase().includes(query))
            );
        });
    }
    
    // Update counter
    currentSectionCount.textContent = `${dataset.length} ${getNounBulgarian(dataset.length)}`;
    
    // Clear container
    cardsContainer.innerHTML = '';
    
    if (dataset.length === 0) {
        cardsContainer.innerHTML = `
            <div class="no-results-box" style="grid-column: 1 / -1; text-align: center; padding: 50px 0; background: var(--bg-glass); border: 1px dashed var(--border-glow); border-radius: 6px;">
                <span style="font-size: 40px; display: block; margin-bottom: 15px;">🔍</span>
                <p style="font-family: var(--font-mono); font-size: 14px; color: var(--text-secondary); letter-spacing: 1px;">НЯМА НАМЕРЕНИ РЕЗУЛТАТИ</p>
                <p style="font-size: 12px; color: var(--text-muted); margin-top: 5px;">Опитайте да потърсите с друго име или категория.</p>
            </div>
        `;
        return;
    }
    
    dataset.forEach(item => {
        const card = document.createElement('div');
        card.className = 'cyber-card';
        card.id = `card-${item.id}`;
        card.addEventListener('click', () => openDetailModal(item));
        
        // Cyber Corners
        card.innerHTML = `
            <div class="cyber-corner top-left"></div>
            <div class="cyber-corner top-right"></div>
            <div class="cyber-corner bottom-left"></div>
            <div class="cyber-corner bottom-right"></div>
        `;
        
        // Card Header Meta
        const headerMeta = document.createElement('div');
        headerMeta.className = 'card-header-meta';
        headerMeta.innerHTML = `
            <span class="card-category-badge">${item.category || ''}</span>
            <span class="card-badge-right">${item.weight || item.class || (item.faction ? '// ФРАКЦИЯ' : '') || ''}</span>
        `;
        card.appendChild(headerMeta);
        
        // Card Image Box (Image render with Emoji fallback)
        const imgBox = document.createElement('div');
        imgBox.className = 'card-image-box';
        
        if (item.image) {
            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.name;
            img.className = 'card-image';
            img.addEventListener('dragstart', (e) => e.preventDefault());
            imgBox.appendChild(img);
        } else {
            imgBox.textContent = item.emoji || '📦';
        }
        card.appendChild(imgBox);
        
        // Card Body Info
        const titleEl = document.createElement('h3');
        titleEl.className = 'card-title';
        titleEl.textContent = item.name;
        card.appendChild(titleEl);
        
        const descEl = document.createElement('p');
        descEl.className = 'card-desc';
        descEl.textContent = item.description;
        card.appendChild(descEl);
        
        // Custom section based styling in card
        if (activeSection === 'weapons' && item.stats) {
            const statsEl = document.createElement('div');
            statsEl.className = 'card-stats';
            statsEl.innerHTML = `
                <div class="stat-row">
                    <span class="stat-label">Damage</span>
                    <div class="stat-bar-outer"><div class="stat-bar-inner" style="width: ${item.stats.damage}%"></div></div>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Fire Rate</span>
                    <div class="stat-bar-outer"><div class="stat-bar-inner" style="width: ${item.stats.fireRate}%"></div></div>
                </div>
            `;
            card.appendChild(statsEl);
        } else if (activeSection === 'cars' && item.stats) {
            const statsEl = document.createElement('div');
            statsEl.className = 'card-stats';
            statsEl.innerHTML = `
                <div class="stat-row">
                    <span class="stat-label">Скорост</span>
                    <div class="stat-bar-outer"><div class="stat-bar-inner" style="width: ${item.stats.speed}%"></div></div>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Управление</span>
                    <div class="stat-bar-outer"><div class="stat-bar-inner" style="width: ${item.stats.handling}%"></div></div>
                </div>
            `;
            card.appendChild(statsEl);
        }
        
        // Bottom Action Bar
        const actionBar = document.createElement('div');
        actionBar.className = 'card-action-bar';
        let costContent = '';
        if (item.price) {
            costContent = `Цена: <span class="card-cost-accent">${item.price}</span>`;
        } else if (item.faction) {
            costContent = `<span class="card-cost-accent">${item.rank}</span>`;
        }
        actionBar.innerHTML = `
            <span class="card-cost">${costContent}</span>
            <span class="card-more-btn">ДЕТАЙЛИ //</span>
        `;
        card.appendChild(actionBar);
        
        cardsContainer.appendChild(card);
    });
}

function getNounBulgarian(count) {
    if (count === 1) return 'намерен';
    return 'намерени';
}

// 5. DETAIL MODAL ENGINE
function openDetailModal(item) {
    detailModalBody.innerHTML = '';
    
    const modalGrid = document.createElement('div');
    modalGrid.className = 'modal-grid';
    
    // Left Area (Image & Side Meta)
    const leftArea = document.createElement('div');
    leftArea.className = 'modal-img-area';
    
    let sideMetaHTML = '';
    if (activeSection === 'items') {
        sideMetaHTML = `
            <div class="modal-meta-box"><span class="modal-meta-label">Тегло</span><span class="modal-meta-value">${item.weight}</span></div>
            <div class="modal-meta-box"><span class="modal-meta-label">Статус</span><span class="modal-meta-value">${item.legal}</span></div>
        `;
    } else if (activeSection === 'weapons') {
        sideMetaHTML = `
            <div class="modal-meta-box"><span class="modal-meta-label">Патрони</span><span class="modal-meta-value">${item.ammo}</span></div>
        `;
    } else if (activeSection === 'scripts') {
        sideMetaHTML = `
            <div class="modal-meta-box"><span class="modal-meta-label">Достъп</span><span class="modal-meta-value">Всички</span></div>
        `;
    } else if (activeSection === 'characters') {
        sideMetaHTML = `
            <div class="modal-meta-box"><span class="modal-meta-label">Фракция</span><span class="modal-meta-value">${item.faction}</span></div>
            <div class="modal-meta-box"><span class="modal-meta-label">Статус</span><span class="modal-meta-value">${item.status}</span></div>
        `;
    } else if (activeSection === 'cars') {
        sideMetaHTML = `
            <div class="modal-meta-box"><span class="modal-meta-label">Клас</span><span class="modal-meta-value">${item.class}</span></div>
        `;
    }
    
    const imgContentHTML = item.image
        ? `<img src="${item.image}" alt="${item.name}" class="modal-image" ondragstart="return false;">`
        : item.emoji || '📦';
        
    leftArea.innerHTML = `
        <div class="modal-emoji">${imgContentHTML}</div>
        <div class="modal-side-meta">${sideMetaHTML}</div>
    `;
    modalGrid.appendChild(leftArea);
    
    // Right Area (Text details, stats, features)
    const rightArea = document.createElement('div');
    rightArea.className = 'modal-info-area';
    
    const categoryName = item.category || activeSection.toUpperCase();
    rightArea.innerHTML = `
        <span class="modal-subtitle">// ${categoryName}</span>
        <h2 class="modal-title">${item.name}</h2>
        <p class="modal-desc">${item.description}</p>
    `;
    
    // Section-specific layouts in modal
    if (activeSection === 'weapons' && item.stats) {
        const statsTitle = document.createElement('h4');
        statsTitle.className = 'modal-stats-title';
        statsTitle.textContent = 'БОЙНИ ХАРАКТЕРИСТИКИ:';
        rightArea.appendChild(statsTitle);
        
        const statsList = document.createElement('div');
        statsList.className = 'modal-stats-list';
        statsList.innerHTML = `
            <div class="modal-stat-item">
                <div class="stat-row"><span class="stat-label">Damage (Щета)</span><span class="stat-value">${item.stats.damage}%</span></div>
                <div class="modal-stat-bar-outer"><div class="modal-stat-bar-inner" data-width="${item.stats.damage}" style="width: 0%"></div></div>
            </div>
            <div class="modal-stat-item">
                <div class="stat-row"><span class="stat-label">Fire Rate (Скорострелност)</span><span class="stat-value">${item.stats.fireRate}%</span></div>
                <div class="modal-stat-bar-outer"><div class="modal-stat-bar-inner" data-width="${item.stats.fireRate}" style="width: 0%"></div></div>
            </div>
            <div class="modal-stat-item">
                <div class="stat-row"><span class="stat-label">Accuracy (Точност)</span><span class="stat-value">${item.stats.accuracy}%</span></div>
                <div class="modal-stat-bar-outer"><div class="modal-stat-bar-inner" data-width="${item.stats.accuracy}" style="width: 0%"></div></div>
            </div>
            <div class="modal-stat-item">
                <div class="stat-row"><span class="stat-label">Range (Обсег)</span><span class="stat-value">${item.stats.range}%</span></div>
                <div class="modal-stat-bar-outer"><div class="modal-stat-bar-inner" data-width="${item.stats.range}" style="width: 0%"></div></div>
            </div>
        `;
        rightArea.appendChild(statsList);
    } else if (activeSection === 'cars' && item.stats) {
        const statsTitle = document.createElement('h4');
        statsTitle.className = 'modal-stats-title';
        statsTitle.textContent = 'ПАРАМЕТРИ НА АВТОМОБИЛА:';
        rightArea.appendChild(statsTitle);
        
        const statsList = document.createElement('div');
        statsList.className = 'modal-stats-list';
        statsList.innerHTML = `
            <div class="modal-stat-item">
                <div class="stat-row"><span class="stat-label">Speed (Макс. Скорост)</span><span class="stat-value">${item.stats.speed}%</span></div>
                <div class="modal-stat-bar-outer"><div class="modal-stat-bar-inner" data-width="${item.stats.speed}" style="width: 0%"></div></div>
            </div>
            <div class="modal-stat-item">
                <div class="stat-row"><span class="stat-label">Traction (Сцепление)</span><span class="stat-value">${item.stats.traction}%</span></div>
                <div class="modal-stat-bar-outer"><div class="modal-stat-bar-inner" data-width="${item.stats.traction}" style="width: 0%"></div></div>
            </div>
            <div class="modal-stat-item">
                <div class="stat-row"><span class="stat-label">Braking (Спирачки)</span><span class="stat-value">${item.stats.braking}%</span></div>
                <div class="modal-stat-bar-outer"><div class="modal-stat-bar-inner" data-width="${item.stats.braking}" style="width: 0%"></div></div>
            </div>
            <div class="modal-stat-item">
                <div class="stat-row"><span class="stat-label">Handling (Управление)</span><span class="stat-value">${item.stats.handling}%</span></div>
                <div class="modal-stat-bar-outer"><div class="modal-stat-bar-inner" data-width="${item.stats.handling}" style="width: 0%"></div></div>
            </div>
        `;
        rightArea.appendChild(statsList);
    } else if (activeSection === 'scripts' && item.features) {
        const featTitle = document.createElement('h4');
        featTitle.className = 'modal-features-title';
        featTitle.textContent = 'ФУНКЦИИ И ВЪЗМОЖНОСТИ:';
        rightArea.appendChild(featTitle);
        
        const featList = document.createElement('div');
        featList.className = 'features-list';
        item.features.forEach(feat => {
            const featEl = document.createElement('div');
            featEl.className = 'feature-item';
            featEl.innerHTML = `<span class="feature-bullet">&gt;&gt;</span> <span class="feature-text">${feat}</span>`;
            featList.appendChild(featEl);
        });
        rightArea.appendChild(featList);
    } else if (activeSection === 'characters') {
        const rankTitle = document.createElement('h4');
        rankTitle.className = 'modal-features-title';
        rankTitle.innerHTML = `РАНГ: <span style="color: var(--neon-cyan);">${item.rank}</span>`;
        rightArea.appendChild(rankTitle);
    }
    
    // Bottom Price box in Modal
    if (item.price) {
        const priceBox = document.createElement('div');
        priceBox.className = 'modal-price-box';
        let isSpecial = item.price.includes('Не се продава') || item.price.includes('Вградена') || item.price.includes('Черен пазар');
        priceBox.innerHTML = `
            <span class="modal-price-label">ЗАПЛАЩАНЕ В СЪРВЪРА</span>
            <span class="modal-price-val ${isSpecial ? 'special' : ''}">${item.price}</span>
        `;
        rightArea.appendChild(priceBox);
    }
    
    modalGrid.appendChild(rightArea);
    detailModalBody.appendChild(modalGrid);
    
    // Open modal
    detailModal.classList.remove('hidden');
    
    // Animate stats bars with custom delay
    setTimeout(() => {
        const statBars = detailModalBody.querySelectorAll('.modal-stat-bar-inner');
        statBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = `${targetWidth}%`;
        });
    }, 100);
}

function closeDetailModal() {
    detailModal.classList.add('hidden');
}

// 6. EVENT BINDINGS
function initializeEvents() {
    // Logo and Home navigation
    serverLogo.addEventListener('click', showHome);
    navHomeBtn.addEventListener('click', showHome);
    
    // Dropdown toggle
    dropdownTriggerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownContainer.classList.toggle('open');
        const isOpen = dropdownContainer.classList.contains('open');
        dropdownTriggerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    
    // Click outside dropdown to close it
    document.addEventListener('click', () => {
        dropdownContainer.classList.remove('open');
        dropdownTriggerBtn.setAttribute('aria-expanded', 'false');
    });
    
    // Dropdown choices
    dropdownItems.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetSection = btn.getAttribute('data-section');
            showSection(targetSection);
            dropdownContainer.classList.remove('open');
            dropdownTriggerBtn.setAttribute('aria-expanded', 'false');
            
            // Close mobile menu if open
            navLinks.classList.remove('open');
            mobileHamburgerBtn.classList.remove('open');
        });
    });
    
    // Home Hero explore button
    homeExploreBtn.addEventListener('click', () => {
        showSection('items');
    });
    
    // Home preview grid cards
    previewCards.forEach(card => {
        card.addEventListener('click', () => {
            const target = card.getAttribute('data-target');
            showSection(target);
        });
    });
    
    // Search inputs
    dbSearchInput.addEventListener('input', (e) => {
        activeSearchQuery = e.target.value;
        renderCards();
    });
    
    // Modal controls
    closeModalBtn.addEventListener('click', closeDetailModal);
    detailModal.addEventListener('click', (e) => {
        if (e.target === detailModal) {
            closeDetailModal();
        }
    });
    
    // Mobile Hamburger
    mobileHamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        mobileHamburgerBtn.classList.toggle('open');
    });
    
    // Simulated dynamic player counts
    setInterval(() => {
        const playersEl = document.getElementById('online-players-count');
        if (playersEl) {
            let currentPlayers = parseInt(playersEl.textContent);
            let change = Math.floor(Math.random() * 5) - 2; // -2 to +2 change
            let nextPlayers = Math.max(110, Math.min(185, currentPlayers + change));
            playersEl.textContent = nextPlayers;
        }
    }, 7000);
}

// ==========================================================================
// 7. SECURITY SUITE - STRICT COPY PROTECTION & SECURITY POLICIES
// ==========================================================================
function enableSecuritySuite() {
    // 1. Right click context menu blocker
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        console.warn('%cVICE STREETS DATABASE: Access Denied. Context Menu operations are disabled.', 'color: #ff007f; font-family: monospace; font-size: 13px; font-weight: bold;');
        return false;
    });

    // 2. Drag & Drop blocker for images and anchors (prevent saving/copying visuals)
    document.addEventListener('dragstart', (e) => {
        if (e.target.nodeName === 'IMG' || e.target.nodeName === 'A' || e.target.classList.contains('card-image-box') || e.target.classList.contains('modal-emoji') || e.target.classList.contains('card-image') || e.target.classList.contains('modal-image')) {
            e.preventDefault();
            return false;
        }
    });

    // 3. Prevent Copy/Cut via keyboard shortcuts and general selection protection
    document.addEventListener('copy', (e) => {
        e.preventDefault();
        console.warn('%cVICE STREETS DATABASE: Copy protection active. Operation blocked.', 'color: #ff007f; font-family: monospace; font-size: 13px; font-weight: bold;');
        return false;
    });
    
    document.addEventListener('cut', (e) => {
        e.preventDefault();
        return false;
    });

    // 4. Heavy keyboard security hooks (Block F12, developer tools, view source, save page)
    document.addEventListener('keydown', (e) => {
        // Prevent F12
        if (e.keyCode === 123) {
            e.preventDefault();
            console.warn('%cVICE STREETS DATABASE: Inspecting elements is prohibited.', 'color: #ff007f; font-family: monospace; font-size: 13px; font-weight: bold;');
            return false;
        }
        
        // Prevent Ctrl+Shift+I (DevTools)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
            e.preventDefault();
            return false;
        }
        
        // Prevent Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
            e.preventDefault();
            return false;
        }
        
        // Prevent Ctrl+Shift+C (Inspect Element)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
            e.preventDefault();
            return false;
        }

        // Prevent Ctrl+U (View Source)
        if (e.ctrlKey && e.keyCode === 85) {
            e.preventDefault();
            console.warn('%cVICE STREETS DATABASE: Source view is secure.', 'color: #ff007f; font-family: monospace; font-size: 13px; font-weight: bold;');
            return false;
        }
        
        // Prevent Ctrl+S (Save Page)
        if (e.ctrlKey && e.keyCode === 83) {
            e.preventDefault();
            return false;
        }
        
        // Prevent Ctrl+A (Select All)
        if (e.ctrlKey && e.keyCode === 65) {
            e.preventDefault();
            return false;
        }
        
        // Prevent Ctrl+C (Copy)
        if (e.ctrlKey && e.keyCode === 67) {
            e.preventDefault();
            return false;
        }
        
        // Prevent Ctrl+X (Cut)
        if (e.ctrlKey && e.keyCode === 88) {
            e.preventDefault();
            return false;
        }
    });
    
    // Add CSS rule dynamically as an extra layer of protection
    const style = document.createElement('style');
    style.innerHTML = `
        /* Extra visual indicators that code protection is enabled */
        body {
            -webkit-user-select: none !important;
            -moz-user-select: none !important;
            -ms-user-select: none !important;
            user-select: none !important;
        }
        iframe, img, video {
            pointer-events: none !important;
            user-select: none !important;
            -webkit-user-drag: none !important;
        }
    `;
    document.head.appendChild(style);
}

// 8. APP INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    initializeEvents();
    enableSecuritySuite();
    showHome();
    
    console.log('%c// VICE STREETS RP DATABASE ONLINE //', 'color: #00f3ff; font-family: monospace; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px rgba(0, 243, 255, 0.4);');
    console.log('%cContent protection and security services loaded successfully.', 'color: #8a90a2; font-family: monospace; font-size: 11px;');
});
