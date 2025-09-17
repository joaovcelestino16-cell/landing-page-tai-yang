// Landing Page JavaScript - Instituto Tai Yang

// Configurações globais
const CONFIG = {
    animationDuration: 300,
    scrollOffset: 80,
    formEndpoint: '/api/contact', // Endpoint para envio do formulário
    whatsappNumber: '5511999999999', // Número do WhatsApp (formato internacional)
    whatsappMessage: 'Olá! Gostaria de agendar uma consulta de acupuntura médica.'
};

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    setupAnimations();
    setupFormValidation();
});

// Inicialização da página
function initializePage() {
    console.log('Instituto Tai Yang - Landing Page inicializada');
    
    // Adicionar classe de carregamento
    document.body.classList.add('loaded');
    
    // Configurar scroll suave
    setupSmoothScroll();
    
    // Configurar efeitos de parallax
    setupParallaxEffects();
    
    // Configurar animações de entrada
    setupScrollAnimations();
}

// Configurar event listeners
function setupEventListeners() {
    // Navegação suave
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', handleSmoothScroll);
    });
    
    // Formulário de contato
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Botões de CTA
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', handleCTAClick);
    });
    
    // Efeitos de hover nos cards
    const cards = document.querySelectorAll('.problem-card, .service-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', handleCardHover);
        card.addEventListener('mouseleave', handleCardLeave);
    });
    
    // Scroll para mostrar/ocultar header
    window.addEventListener('scroll', handleScroll);
    
    // Resize para responsividade
    window.addEventListener('resize', handleResize);
}

// Configurar animações
function setupAnimations() {
    // Animar elementos quando entram na viewport
    const animatedElements = document.querySelectorAll('.problem-card, .service-card, .hero-text, .hero-image');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Configurar validação do formulário
function setupFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

// Validação de campo individual
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // Remover classes de erro anteriores
    field.classList.remove('error');
    
    // Validação específica por tipo
    if (field.type === 'tel') {
        if (!isValidPhone(value)) {
            showFieldError(field, 'Por favor, insira um número de telefone válido');
        }
    } else if (field.type === 'text') {
        if (value.length < 2) {
            showFieldError(field, 'Por favor, insira um nome válido');
        }
    }
}

// Limpar erro do campo
function clearFieldError(event) {
    const field = event.target;
    field.classList.remove('error');
    const errorMsg = field.parentNode.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

// Mostrar erro do campo
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Remover mensagem de erro anterior
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Adicionar nova mensagem de erro
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ff6b6b';
    errorDiv.style.fontSize = '14px';
    errorDiv.style.marginTop = '4px';
    
    field.parentNode.appendChild(errorDiv);
}

// Validar telefone
function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10,11}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

// Configurar scroll suave
function setupSmoothScroll() {
    // Adicionar CSS para scroll suave
    const style = document.createElement('style');
    style.textContent = `
        html {
            scroll-behavior: smooth;
        }
        .error {
            border-color: #ff6b6b !important;
        }
    `;
    document.head.appendChild(style);
}

// Configurar efeitos de parallax
function setupParallaxEffects() {
    const heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    });
}

// Configurar animações de scroll
function setupScrollAnimations() {
    const elements = document.querySelectorAll('.problem-card, .service-card');
    
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });
}

// Manipular scroll suave
function handleSmoothScroll(event) {
    event.preventDefault();
    
    const targetId = event.target.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
        const targetPosition = targetElement.offsetTop - CONFIG.scrollOffset;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Manipular envio do formulário
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Validar formulário
    if (!validateForm(form)) {
        return;
    }
    
    // Mostrar loading
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitButton.disabled = true;
    
    // Simular envio (substituir por chamada real da API)
    setTimeout(() => {
        // Sucesso
        showNotification('Formulário enviado com sucesso! Entraremos em contato em breve.', 'success');
        form.reset();
        
        // Redirecionar para WhatsApp
        redirectToWhatsApp(formData);
        
        // Restaurar botão
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
    }, 2000);
}

// Validar formulário completo
function validateForm(form) {
    const requiredFields = form.querySelectorAll('input[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'Este campo é obrigatório');
            isValid = false;
        }
    });
    
    return isValid;
}

// Redirecionar para WhatsApp
function redirectToWhatsApp(formData) {
    const name = formData.get('name');
    const phone = formData.get('phone');
    
    const message = `Olá! Meu nome é ${name} e gostaria de agendar uma consulta de acupuntura médica. Meu telefone é ${phone}.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// Manipular clique em CTA
function handleCTAClick(event) {
    const button = event.target.closest('.btn');
    
    // Adicionar efeito de clique
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
    
    // Scroll para formulário se for botão de agendamento
    if (button.textContent.includes('Agendar')) {
        scrollToForm();
    }
}

// Scroll para formulário
function scrollToForm() {
    const formSection = document.getElementById('cta');
    if (formSection) {
        const targetPosition = formSection.offsetTop - CONFIG.scrollOffset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Scroll para serviços
function scrollToServices() {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
        const targetPosition = servicesSection.offsetTop - CONFIG.scrollOffset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Manipular hover dos cards
function handleCardHover(event) {
    const card = event.currentTarget;
    card.style.transform = 'translateY(-10px) scale(1.02)';
    card.style.boxShadow = '0 20px 40px rgba(82, 173, 255, 0.3)';
}

function handleCardLeave(event) {
    const card = event.currentTarget;
    card.style.transform = 'translateY(0) scale(1)';
    card.style.boxShadow = '0 10px 30px rgba(82, 173, 255, 0.2)';
}

// Manipular scroll
function handleScroll() {
    const header = document.querySelector('.header');
    const scrolled = window.pageYOffset;
    
    if (scrolled > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Atualizar indicador de progresso
    updateScrollProgress();
}

// Atualizar progresso do scroll
function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Criar ou atualizar barra de progresso
    let progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #52ADFF, #6be178);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
    }
    
    progressBar.style.width = `${scrollPercent}%`;
}

// Manipular resize
function handleResize() {
    // Ajustar layout responsivo
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        document.body.classList.add('mobile');
    } else {
        document.body.classList.remove('mobile');
    }
}

// Mostrar notificação
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#18B429' : type === 'error' ? '#ff6b6b' : '#52ADFF'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Adicionar estilos de animação
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .header.scrolled {
        background: rgba(25, 32, 60, 0.95);
        backdrop-filter: blur(20px);
    }
    
    .loaded {
        opacity: 1;
    }
    
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(animationStyles);

// Utilitários
const utils = {
    // Debounce function
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle function
    throttle: function(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Verificar se elemento está na viewport
    isInViewport: function(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};

// Aplicar debounce/throttle aos event listeners
window.addEventListener('scroll', utils.throttle(handleScroll, 16));
window.addEventListener('resize', utils.debounce(handleResize, 250));

// Exportar funções globais para uso no HTML
window.scrollToForm = scrollToForm;
window.scrollToServices = scrollToServices;

console.log('Instituto Tai Yang - JavaScript carregado com sucesso!');
