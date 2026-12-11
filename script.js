// Конфигурация
const config = {
    bubbleColors: ['#ff9a9e', '#fad0c4', '#fbc2eb', '#a6c1ee', '#d4fc79', '#96e6a1'],
    minSize: 20,
    maxSize: 80,
    animationDuration: 8000,
    autoGenerateInterval: 1000
};

// Переменные состояния
let autoGenerationEnabled = true;
let autoGenerationInterval;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    createControls();
    startAutoGeneration();
    
    // Обработчик кликов для создания пузырей
    document.addEventListener('click', function(e) {
        if (e.target.tagName !== 'BUTTON') {
            createBubble(e.clientX, e.clientY);
        }
    });
    
    // Адаптация к изменению размера окна
    window.addEventListener('resize', function() {
        document.querySelectorAll('.bubble').forEach(bubble => {
            if (isOutOfViewport(bubble)) {
                bubble.remove();
            }
        });
    });
});

// Создание пузыря
function createBubble(x, y) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    
    // Случайный размер
    const size = Math.random() * (config.maxSize - config.minSize) + config.minSize;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    
    // Позиция
    bubble.style.left = `${x - size/2}px`;
    bubble.style.top = `${y - size/2}px`;
    
    // Случайный цвет
    const color = config.bubbleColors[Math.floor(Math.random() * config.bubbleColors.length)];
    bubble.style.background = color;
    
    // Случайная задержка анимации
    bubble.style.animationDelay = `${Math.random() * 2}s`;
    
    document.body.appendChild(bubble);
    
    // Обработчик клика для лопания пузыря
    bubble.addEventListener('click', function(e) {
        e.stopPropagation();
        popBubble(bubble);
    });
    
    // Удаление после анимации
    setTimeout(() => {
        if (bubble.parentNode) {
            bubble.remove();
        }
    }, config.animationDuration);
}

// Лопание пузыря
function popBubble(bubble) {
    bubble.classList.add('popped');
    setTimeout(() => {
        if (bubble.parentNode) {
            bubble.remove();
        }
    }, 500);
}

// Автогенерация пузырей
function startAutoGeneration() {
    autoGenerationInterval = setInterval(() => {
        if (autoGenerationEnabled) {
            const x = Math.random() * window.innerWidth;
            const y = window.innerHeight - 50; // Ниже экрана
            createBubble(x, y);
        }
    }, config.autoGenerateInterval);
}

// Создание элементов управления
function createControls() {
    const controls = document.createElement('div');
    controls.className = 'controls';
    
    const autoBtn = document.createElement('button');
    autoBtn.textContent = '⏸️ Пауза';
    autoBtn.onclick = toggleAutoGeneration;
    
    const clearBtn = document.createElement('button');
    clearBtn.textContent = '🧹 Очистить';
    clearBtn.onclick = clearAllBubbles;
    
    controls.appendChild(autoBtn);
    controls.appendChild(clearBtn);
    document.body.appendChild(controls);
}

// Переключение автогенерации
function toggleAutoGeneration() {
    autoGenerationEnabled = !autoGenerationEnabled;
    const button = document.querySelector('.controls button');
    button.textContent = autoGenerationEnabled ? '⏸️ Пауза' : '▶️ Продолжить';
}

// Очистка всех пузырей
function clearAllBubbles() {
    document.querySelectorAll('.bubble').forEach(bubble => {
        popBubble(bubble);
    });
}

// Проверка, вышел ли пузырь за пределы видимой области
function isOutOfViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.bottom < 0 ||
        rect.top > window.innerHeight ||
        rect.right < 0 ||
        rect.left > window.innerWidth
    );
}