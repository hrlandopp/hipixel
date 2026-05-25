// ========================================
// HYPIXEL - SCRIPT INTERACTIVO
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupProductButtons();
    setupCartButtons();
    setupHeaderIcons();
});

// ========================================
// INICIALIZACIÓN
// ========================================

function initializePage() {
    setupNavigation();
    setupSubTabs();
    setupMobileMenu();
    setupAnimations();
    initParticles();
    console.log('[Sistema Inicializado] Proveedor de Soluciones Tecnológicas - Desarrollado por Miguel Angel Poc Pop (2026)');
}

// ========================================
// NAVEGACIÓN PRINCIPAL
// ========================================

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const tabsContainer = document.getElementById('tabsContainer');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            showSection(sectionId);

            // Actualizar links activos
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Crear tabs de la sección
            generateSubTabs(sectionId);
        });
    });

    // Activar primer tab
    navLinks[0].click();
}

// ========================================
// MOSTRAR SECCIONES
// ========================================

function showSection(sectionId) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar sección seleccionada
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
        window.scrollTo({ top: 300, behavior: 'smooth' });
    }
}

// ========================================
// GENERAR TABS DINÁMICOS
// ========================================

function generateSubTabs(sectionId) {
    const tabsContainer = document.getElementById('tabsContainer');
    tabsContainer.innerHTML = '';

    const tabsMap = {
        'inicio': ['INICIO', 'DESTACADOS', 'PROMOCIONES', 'COMUNIDAD'],
        'componentes': ['COMPONENTES', 'ARMADOS', 'BUNDLES', 'MARCAS'],
        'accesorios': ['ACCESORIOS', 'PERIFÉRICOS', 'MESAS', 'OFERTAS'],
        'recargas': ['RECARGAS', 'SUSCRIPCIONES', 'PASES', 'PROMO'],
        'torneos': ['TORNEOS', 'EQUIPOS', 'RANKINGS', 'PREMIOS'],
        'soporte': ['AYUDA', 'REPORTES', 'FEEDBACK', 'FAQ'],
        'servicios': ['ENSAMBLAJE', 'MANTENIMIENTO', 'OVERCLOCKING', 'MODDING']
    };

    const tabs = tabsMap[sectionId] || [];

    tabs.forEach((tab, index) => {
        const button = document.createElement('button');
        button.className = 'tab-button' + (index === 0 ? ' active' : '');
        button.textContent = tab;
        button.addEventListener('click', () => {
            // Remover activo de otros
            document.querySelectorAll('.tab-button').forEach(b => {
                b.classList.remove('active');
            });
            button.classList.add('active');
        });
        tabsContainer.appendChild(button);
    });
}

// ========================================
// SUB-TABS (dentro de secciones)
// ========================================

function setupSubTabs() {
    const subTabButtons = document.querySelectorAll('.sub-tab');

    subTabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            const parent = button.parentElement;

            // Obtener todos los tabs del contenedor padre
            const allTabs = parent.parentElement.querySelectorAll(
                '.component-tab, .accessory-tab, .recarga-tab, .torneo-tab, .soporte-tab, .servicio-tab'
            );
            const allButtons = parent.querySelectorAll('.sub-tab');

            // Remover clases activas
            allTabs.forEach(tab => tab.classList.remove('active'));
            allButtons.forEach(btn => btn.classList.remove('active'));

            // Agregar clase activa
            button.classList.add('active');
            const activeTab = parent.parentElement.querySelector(`#${tabName}`);
            if (activeTab) {
                activeTab.classList.add('active');
            }
        });
    });
}

// ========================================
// MENÚ MÓVIL
// ========================================

function setupMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer click en un link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// ========================================
// ANIMACIONES
// ========================================

function setupAnimations() {
    // Animación de scroll para productos
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-in-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    // Observar todos los productos
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });

    // Animación de números
    animateNumbers();
}

function animateNumbers() {
    const numbers = document.querySelectorAll('.price');
    numbers.forEach(number => {
        const textContent = number.textContent;
        const finalValue = parseFloat(textContent.replace(/[^0-9.]/g, ''));
        if (isNaN(finalValue)) return;
        
        let currentValue = 0;

        number.addEventListener('mouseenter', () => {
            let increment = finalValue / 20;
            let timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                number.textContent = 'Q ' + currentValue.toLocaleString('es-GT', {minimumFractionDigits: 2, maximumFractionDigits: 2});
            }, 30);
        });
    });
}

// ========================================
// EFECTOS DE HOVER EN PRODUCTOS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    setupProductHovers();
});

function setupProductHovers() {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotateY(5deg)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotateY(0deg)';
        });
    });
}

// ========================================
// CARRITO (simulado)
// ========================================

let cart = [];

function setupProductButtons() {
    // Clic en cualquier tarjeta de producto para comprar
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.closest('button')) return; // Evitar conflictos con botones internos
            const title = this.querySelector('h4')?.textContent || 'Producto';
            const price = this.querySelector('.price')?.textContent || 'Q 0.00';
            addToCart(title, price);
            showNotification(`🛒 SISTEMA: "${title}" añadido al carrito.`);
        });
    });

    // Clic en botones de registro y servicios
    const registerButtons = document.querySelectorAll('.btn-register');
    registerButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const card = this.closest('.torneo-card');
            const title = card ? (card.querySelector('h3')?.textContent || 'Servicio') : 'Operación';
            showNotification(`✅ CONFIRMACIÓN: Solicitud registrada para "${title}".`);
        });
    });
}

function setupCartButtons() {
    const sendButtons = document.querySelectorAll('.btn-send');
    sendButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const form = this.closest('form');
            if (form) {
                const inputs = form.querySelectorAll('input, textarea');
                let hasEmpty = false;
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        hasEmpty = true;
                    }
                });
                if (!hasEmpty) {
                    showNotification('Confirmación: Su solicitud ha sido registrada en el sistema exitosamente.');
                    form.reset();
                } else {
                    showNotification('Advertencia de Sistema: Existen campos obligatorios pendientes de completar.');
                }
            }
        });
    });
}

function setupHeaderIcons() {
    const icons = document.querySelectorAll('.header-icons i');
    if(icons[0]) icons[0].parentElement.addEventListener('click', () => {
        showNotification(`🛒 Tienes ${cart.length} artículos en tu carrito.`);
    });
    if(icons[1]) icons[1].addEventListener('click', (e) => {
        e.stopPropagation();
        showNotification('👤 Portal de Usuario: Funcionalidad en desarrollo.');
    });
}

function addToCart(product, price) {
    cart.push({ product, price, date: new Date() });
    updateCartBadge();
}

function updateCartBadge() {
    // Puedes agregar un badge con el número de items
    console.log(`Items en carrito: ${cart.length}`);
}

// ========================================
// NOTIFICACIONES
// ========================================

function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, var(--color-accent-orange) 0%, var(--color-purple) 100%);
        color: #ffffff;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 5px 20px rgba(255, 107, 53, 0.5);
        animation: slideIn 0.3s ease-in-out, slideOut 0.3s ease-in-out 2.7s;
        font-weight: bold;
        letter-spacing: 1px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remover después de 3 segundos
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ========================================
// SISTEMA DE PARTÍCULAS CANVAS
// ========================================

function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 110; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5,
            size: Math.random() * 2.5 + 1,
            color: Math.random() > 0.5 ? '#58a6ff' : '#79c0ff'
        });
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 15;
            ctx.shadowColor = p.color;
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                let p2 = particles[j];
                let dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                if (dist < 140) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${1 - dist / 140})`;
                    ctx.lineWidth = 0.5;
                    ctx.shadowBlur = 0;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    draw();

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

// Agregar keyframes para notificación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes rotateIn {
        from {
            transform: rotate(0deg);
            opacity: 0;
        }
        to {
            transform: rotate(360deg);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// SOPORTE DE FORMULARIO
// ========================================

document.querySelectorAll('.contacto-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        showNotification('📨 Mensaje enviado correctamente. ¡Gracias por contactarnos!');
        
        // Limpiar formulario
        this.reset();
    });
});

// ========================================
// BÚSQUEDA DE PRODUCTOS (simulada)
// ========================================

function searchProducts(query) {
    const products = document.querySelectorAll('.product-card');
    query = query.toLowerCase();

    products.forEach(product => {
        const title = product.querySelector('h4')?.textContent.toLowerCase() || '';
        const description = product.querySelector('p')?.textContent.toLowerCase() || '';

        if (title.includes(query) || description.includes(query)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// ========================================
// EFECTOS DE SONIDO (opcional)
// ========================================

function playClickSound() {
    // Crear oscilador de audio simple
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// ========================================
// TEMA OSCURO/CLARO (Toggle)
// ========================================

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Cargar tema guardado
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
});

// ========================================
// ESTADÍSTICAS (simuladas)
// ========================================

function getShopStats() {
    return {
        products: Math.floor(Math.random() * 10000) + 5000,
        users: Math.floor(Math.random() * 100000) + 50000,
        sales: Math.floor(Math.random() * 1000000) + 500000,
        tournaments: Math.floor(Math.random() * 500) + 100
    };
}

// ========================================
// MODO PANTALLA COMPLETA
// ========================================

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// ========================================
// CONTROLES DE TECLADO
// ========================================

document.addEventListener('keydown', (e) => {
    // F11 para pantalla completa
    if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
    }

    // Teclas de número para navegar secciones
    const sections = ['inicio', 'componentes', 'accesorios', 'recargas', 'torneos', 'soporte'];
    const numberKey = parseInt(e.key);

    if (numberKey > 0 && numberKey <= sections.length) {
        showSection(sections[numberKey - 1]);
    }
});

// ========================================
// COMPARTIR EN REDES SOCIALES
// ========================================

function shareOnSocial(platform, productName = 'HYPIXEL') {
    const urls = {
        twitter: `https://twitter.com/intent/tweet?text=Revisa ${productName} en HYPIXEL&url=https://hypixel.com`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=https://hypixel.com&quote=${productName}`,
        whatsapp: `https://wa.me/?text=Te recomiendo ${productName} de HYPIXEL: https://hypixel.com`
    };

    if (urls[platform]) {
        window.open(urls[platform], '_blank', 'width=600,height=400');
    }
}

// ========================================
// FILTRADO AVANZADO
// ========================================

function filterByPrice(min, max) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        const priceText = product.querySelector('.price')?.textContent || '$0';
        const price = parseInt(priceText.replace(/[^0-9]/g, ''));

        if (price >= min && price <= max) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// ========================================
// RECOMENDACIONES PERSONALIZADAS
// ========================================

function getRecommendations(userProfile) {
    const recommendations = {
        gamer: ['RTX 4090 SUPER', 'Teclado Mecánico RGB', 'Monitor 240Hz'],
        budget: ['DDR5 32GB', 'RTX 4070', 'Teclado Gaming Compacto'],
        streamer: ['Micrófono Condensador', 'Monitor 4K 144Hz', 'Auriculares 7.1']
    };

    return recommendations[userProfile] || [];
}

// ========================================
// HISTORIAL DE BÚSQUEDA
// ========================================

const searchHistory = [];

function saveSearch(query) {
    if (!searchHistory.includes(query)) {
        searchHistory.push(query);
        localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
    }
}

function getSearchHistory() {
    return JSON.parse(localStorage.getItem('searchHistory')) || [];
}

// ========================================
// ESTADÍSTICAS DE USUARIO
// ========================================

const userStats = {
    lastVisit: null,
    totalVisits: 0,
    favoriteSection: 'componentes',
    cartItems: []
};

function updateUserStats() {
    userStats.lastVisit = new Date();
    userStats.totalVisits++;
    localStorage.setItem('userStats', JSON.stringify(userStats));
}

// Actualizar stats al cargar
updateUserStats();

// ========================================
// MODO DESARROLLADOR
// ========================================

console.log('%c HYPIXEL SHOP v1.0', 'font-size: 20px; color: #ff6b35; font-weight: bold;');
console.log('%c Comando: getShopStats() para ver estadísticas', 'color: #f7931e;');
console.log('%c Comando: shareOnSocial("twitter") para compartir', 'color: #f7931e;');
console.log('%c Comando: filterByPrice(100, 500) para filtrar por precio', 'color: #f7931e;');

// Hacer funciones globales disponibles
window.getShopStats = getShopStats;
window.shareOnSocial = shareOnSocial;
window.filterByPrice = filterByPrice;
window.toggleTheme = toggleTheme;
window.toggleFullscreen = toggleFullscreen;
window.getRecommendations = getRecommendations;

// ========================================
// CARGAR ANIMACIONES ADICIONALES
// ========================================

function initAdvancedAnimations() {
    // Parallax effect en scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax');
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

initAdvancedAnimations();

console.log('✓ HYPIXEL inicializado correctamente');
