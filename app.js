/**
 * Site de Assistência Técnica - JavaScript Puro
 * Mobile-first, sem dependências externas
 */

// ============================================
// CONFIGURAÇÃO - Edite aqui seus dados
// ============================================
const CONFIG = {
  // WhatsApp (apenas números, com código do país)
  whatsappNumber: '5511999999999', // {telefone_whatsapp}
  
  // Localização
  city: 'São Paulo', // {cidade}
  neighborhood: 'Centro', // {bairro}
  region: 'Grande São Paulo', // {região}
  
  // Horários
  businessHours: 'Seg a Sex: 8h às 18h | Sáb: 8h às 13h',
  
  // Nome do negócio
  businessName: 'TechFix Assistência',
  
  // Garantia (em dias)
  warrantyDays: 90,
};

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

/**
 * Monta a URL do WhatsApp Click-to-Chat
 * @param {string} message - Mensagem a ser enviada
 * @returns {string} URL completa do WhatsApp
 */
function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encoded}`;
}

/**
 * Monta a mensagem de orçamento
 * @param {Object} data - Dados do formulário
 * @returns {string} Mensagem formatada
 */
function buildQuoteMessage(data) {
  let message = `Olá! Quero um orçamento.\n`;
  message += `Meu nome: ${data.name}\n`;
  message += `Aparelho: ${data.deviceType}\n`;
  message += `Problema: ${data.problem}`;
  
  if (data.neighborhood) {
    message += `\nBairro/Região: ${data.neighborhood}`;
  }
  
  return message;
}

/**
 * Formata número de telefone para exibição
 * @param {string} phone - Número no formato 5511999999999
 * @returns {string} Número formatado: +55 (11) 99999-9999
 */
function formatPhone(phone) {
  const match = phone.match(/^(\d{2})(\d{2})(\d{5})(\d{4})$/);
  if (match) {
    return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}`;
  }
  return phone;
}

/**
 * Valida os dados do formulário
 * @param {Object} data - Dados a validar
 * @returns {{valid: boolean, errors: Object}}
 */
function validateForm(data) {
  const errors = {};
  
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Digite seu nome (mínimo 2 caracteres)';
  } else if (data.name.length > 100) {
    errors.name = 'Nome muito longo';
  }
  
  if (!data.deviceType) {
    errors.deviceType = 'Selecione o tipo de aparelho';
  }
  
  if (!data.problem || data.problem.trim().length < 5) {
    errors.problem = 'Descreva o problema (mínimo 5 caracteres)';
  } else if (data.problem.length > 500) {
    errors.problem = 'Descrição muito longa';
  }
  
  if (data.neighborhood && data.neighborhood.length > 100) {
    errors.neighborhood = 'Texto muito longo';
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

// ============================================
// INICIALIZAÇÃO DA PÁGINA
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Atualiza placeholders com dados da configuração
  updatePlaceholders();
  
  // Configura menu mobile
  setupMobileMenu();
  
  // Configura botões de WhatsApp
  setupWhatsAppButtons();
  
  // Configura formulário
  setupQuoteForm();
});

/**
 * Atualiza todos os placeholders da página com os dados de CONFIG
 */
function updatePlaceholders() {
  // Business name
  const businessNameEls = document.querySelectorAll('#businessName, #footerBusinessName, #footerCopyright');
  businessNameEls.forEach(el => el.textContent = CONFIG.businessName);
  
  // City
  const cityEls = document.querySelectorAll('#heroCity, #faqCity');
  cityEls.forEach(el => el.textContent = CONFIG.city);
  
  // Region
  const regionEl = document.getElementById('faqRegion');
  if (regionEl) regionEl.textContent = CONFIG.region;
  
  // Warranty
  const warrantyEls = document.querySelectorAll('#warrantyBadge, #warrantyTrust, #warrantyFaq');
  warrantyEls.forEach(el => el.textContent = CONFIG.warrantyDays);
  
  // Hours
  const hoursEls = document.querySelectorAll('#faqHours, #footerHours');
  hoursEls.forEach(el => el.textContent = CONFIG.businessHours);
  
  // Footer location
  const footerLocation = document.getElementById('footerLocation');
  if (footerLocation) {
    footerLocation.textContent = `${CONFIG.neighborhood}, ${CONFIG.city} - ${CONFIG.region}`;
  }
  
  // Footer phone
  const footerPhone = document.getElementById('footerPhone');
  if (footerPhone) {
    footerPhone.textContent = formatPhone(CONFIG.whatsappNumber);
  }
  
  // Footer year
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }
}

/**
 * Configura menu mobile
 */
function setupMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  
  if (!menuToggle || !nav) return;
  
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    menuToggle.classList.toggle('active', isOpen);
  });
  
  // Fecha menu ao clicar em um link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav-open');
      menuToggle.classList.remove('active');
    });
  });
}

/**
 * Configura todos os botões de WhatsApp
 */
function setupWhatsAppButtons() {
  // Hero CTA
  const heroCTA = document.getElementById('heroCTA');
  if (heroCTA) {
    heroCTA.href = buildWhatsAppUrl('Olá! Vim pelo site e quero um orçamento.');
    heroCTA.target = '_blank';
    heroCTA.rel = 'noopener noreferrer';
  }
  
  // Float button
  const whatsappFloat = document.getElementById('whatsappFloat');
  if (whatsappFloat) {
    whatsappFloat.href = buildWhatsAppUrl('Olá! Quero um orçamento.');
    whatsappFloat.target = '_blank';
    whatsappFloat.rel = 'noopener noreferrer';
  }
  
  // Cards com data-device e data-problem
  document.querySelectorAll('.btn-whatsapp[data-device]').forEach(btn => {
    const device = btn.dataset.device;
    const problem = btn.dataset.problem;
    const message = `Olá! Quero um orçamento.\nAparelho: ${device}\nProblema: ${problem}`;
    btn.href = buildWhatsAppUrl(message);
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });
}

/**
 * Configura formulário de orçamento
 */
function setupQuoteForm() {
  const form = document.getElementById('quoteForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Verificar honeypot
    const honeypot = document.getElementById('honeypot');
    if (honeypot && honeypot.value) {
      return; // Bot detectado
    }
    
    // Coletar dados
    const data = {
      name: document.getElementById('name').value.trim(),
      deviceType: document.getElementById('deviceType').value,
      problem: document.getElementById('problem').value.trim(),
      neighborhood: document.getElementById('neighborhood').value.trim(),
    };
    
    // Limpar erros anteriores
    clearErrors();
    
    // Validar
    const validation = validateForm(data);
    
    if (!validation.valid) {
      showErrors(validation.errors);
      return;
    }
    
    // Montar mensagem e abrir WhatsApp
    const message = buildQuoteMessage(data);
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank');
  });
}

/**
 * Limpa mensagens de erro
 */
function clearErrors() {
  document.querySelectorAll('.error-message').forEach(el => {
    el.textContent = '';
  });
  document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => {
    el.classList.remove('error');
  });
}

/**
 * Mostra erros de validação
 * @param {Object} errors - Objeto com erros por campo
 */
function showErrors(errors) {
  Object.entries(errors).forEach(([field, message]) => {
    const errorEl = document.getElementById(`${field}Error`);
    const inputEl = document.getElementById(field);
    
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (inputEl) {
      inputEl.classList.add('error');
      inputEl.focus();
    }
  });
}

// ============================================
// CSS adicional para menu mobile (adicionado via JS)
// ============================================

const mobileStyles = document.createElement('style');
mobileStyles.textContent = `
  @media (max-width: 767px) {
    .nav {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: white;
      border-bottom: 1px solid var(--color-border);
      flex-direction: column;
      padding: 0;
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s, padding 0.3s;
    }
    .nav.nav-open {
      display: flex;
      max-height: 300px;
      padding: 1rem;
    }
    .nav a {
      padding: 0.75rem;
      border-radius: 0.5rem;
    }
    .nav a:hover {
      background: var(--color-bg);
    }
  }
  
  .menu-toggle.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }
  .menu-toggle.active span:nth-child(2) {
    opacity: 0;
  }
  .menu-toggle.active span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
  }
  
  .form-group input.error,
  .form-group select.error,
  .form-group textarea.error {
    border-color: hsl(0, 70%, 50%);
  }
`;
document.head.appendChild(mobileStyles);