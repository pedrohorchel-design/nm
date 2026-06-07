// ===== Função para mostrar Toast =====
function showToast(message, duration = 2000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// ===== Handler de cliques dos botões =====
function handleClick(buttonType) {
    if (buttonType === 'primary') {
        showToast('🚀 Bem-vindo ao App!');
        console.log('Botão primário clicado');
    } else if (buttonType === 'secondary') {
        showToast('ℹ️ Aplicativo otimizado para mobile');
        console.log('Botão secundário clicado');
    }
}

// ===== Prevenir zoom duplo em iOS =====
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// ===== Desabilitar scroll horizontal e bounce =====
document.addEventListener('touchstart', (e) => {
    if (e.target.closest('body') && !e.target.closest('.main-content')) {
        e.preventDefault();
    }
}, { passive: false });

document.addEventListener('touchmove', (e) => {
    const mainContent = e.target.closest('.main-content');
    if (!mainContent) {
        e.preventDefault();
    }
}, { passive: false });

// ===== Desabilitar elastic scroll no fim (iOS) =====
document.addEventListener('touchmove', function(e) {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        const isAtTop = mainContent.scrollTop === 0;
        const isAtBottom = mainContent.scrollTop + mainContent.clientHeight >= mainContent.scrollHeight;
        
        if ((isAtTop || isAtBottom) && e.touches.length === 1) {
            e.preventDefault();
        }
    }
}, { passive: false });

// ===== Tratamento de viewport na orientação =====
window.addEventListener('orientationchange', () => {
    // Aguarda a mudança de orientação ser processada
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});

// ===== Inicialização =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ App Mobile iniciado');
    console.log('📱 Viewport: ' + window.innerWidth + 'x' + window.innerHeight);
    console.log('🔧 Dispositivo: ' + (window.innerWidth <= 540 ? 'Mobile' : 'Tablet/Desktop'));
    
    // Configurar viewport corretamente
    const viewport = document.querySelector('meta[name="viewport"]');
    if (navigator.maxTouchPoints > 1 || window.matchMedia('(any-hover: none)').matches) {
        console.log('📲 Dispositivo touch detectado');
    }

    // Exemplo de animação ao carregar
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
        card.style.opacity = '0';
    });

    // Prevenir comportamentos indesejados
    document.body.addEventListener('contextmenu', (e) => {
        // e.preventDefault(); // Descomente se quiser desabilitar menu longo
    });
});

// ===== Keyframes via JavaScript =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ===== Monitoring de Performance =====
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('⏱️ Tempo de carregamento: ' + pageLoadTime + 'ms');
    });
}
