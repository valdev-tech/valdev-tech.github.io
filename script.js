/*
 * Quando mostrar o botão flutuante do WhatsApp.
 * Ele aparece depois que os botões do topo saem da tela e some onde outro
 * botão de WhatsApp já está à vista: nos convites do meio da página e na
 * seção de contato. Assim ele nunca fica por cima de outro botão igual.
 */
function shouldShowWhatsappFloat({ heroCtaVisible, contactVisible, inlineCtaVisible }) {
  return !heroCtaVisible && !contactVisible && !inlineCtaVisible;
}

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const body = document.body;
  const header = document.querySelector('.header');

  /* Troca o ícone de um <svg class="icon"><use href="#i-..."></svg> */
  const setIcon = (el, name) => {
    const use = el.querySelector('use');
    if (use) use.setAttribute('href', `#i-${name}`);
  };

  /* ---------- Tema claro/escuro ---------- */
  const themeToggle = document.getElementById('theme-toggle');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    setIcon(themeToggle, theme === 'dark' ? 'sun' : 'moon');
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
  };

  applyTheme(root.getAttribute('data-theme') || 'light');

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('valdev-theme', next); } catch (e) { /* armazenamento indisponível */ }
  });

  /* ---------- Menu mobile ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const navList = document.getElementById('nav-list');
  const mobileQuery = window.matchMedia('(max-width: 959.98px)');
  const isMenuOpen = () => navList.classList.contains('open');

  const setMenu = (open) => {
    navList.classList.toggle('open', open);
    body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    setIcon(menuToggle, open ? 'xmark' : 'bars');
  };

  menuToggle.addEventListener('click', () => setMenu(!isMenuOpen()));
  navList.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (isMenuOpen() && !navList.contains(e.target) && !menuToggle.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen()) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  // Fecha o menu se a tela crescer (girar o celular, redimensionar a janela)
  mobileQuery.addEventListener('change', (e) => { if (!e.matches) setMenu(false); });

  /* ---------- Linha sob o cabeçalho ao rolar ---------- */
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Seção ativa no menu e botão flutuante do WhatsApp ---------- */
  const navLinks = [...navList.querySelectorAll('a[href^="#"]:not(.btn)')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  const heroActions = document.querySelector('.hero-actions');
  const contactSection = document.getElementById('contato');
  const whatsappFloat = document.getElementById('whatsapp-float');

  const setActive = (id) => {
    navLinks.forEach((a) => {
      const active = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  const floatState = { heroCtaVisible: true, contactVisible: false, inlineCtaVisible: false };
  const updateFloat = () => {
    whatsappFloat.classList.toggle('is-shown', Boolean(shouldShowWhatsappFloat(floatState)));
  };

  if ('IntersectionObserver' in window) {
    // Destaca no menu a seção que está no meio da tela
    const middle = { rootMargin: '-45% 0px -50% 0px' };
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, middle);
    sections.forEach((s) => sectionObserver.observe(s));

    // Seções que não estão no menu limpam o destaque
    const clearObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(null); });
    }, middle);
    ['inicio', 'projetos', 'diferenciais', 'contato'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) clearObserver.observe(el);
    });

    // Botões do topo à vista? (descontando a altura do cabeçalho fixo)
    new IntersectionObserver(([entry]) => {
      floatState.heroCtaVisible = entry.isIntersecting;
      updateFloat();
    }, { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` }).observe(heroActions);

    // Contato à vista?
    new IntersectionObserver(([entry]) => {
      floatState.contactVisible = entry.isIntersecting;
      updateFloat();
    }, { rootMargin: '0px 0px -25% 0px' }).observe(contactSection);

    // O botão de algum convite do meio da página está à vista?
    const visibleInline = new Set();
    const inlineObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleInline.add(entry.target);
        else visibleInline.delete(entry.target);
      });
      floatState.inlineCtaVisible = visibleInline.size > 0;
      updateFloat();
    }, { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` });
    document.querySelectorAll('.cta-inline .btn').forEach((el) => inlineObserver.observe(el));
  } else {
    whatsappFloat.classList.add('is-shown');
  }

  /* ---------- Dúvidas: abre uma por vez ---------- */
  const faqItems = document.querySelectorAll('.faq details');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) faqItems.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  /* ---------- Formulário de contato ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const submitBtn = form.querySelector('button[type="submit"]');
  const success = document.getElementById('form-success');
  const againBtn = document.getElementById('form-again');
  const servicoSelect = document.getElementById('servico');
  const phone = document.getElementById('telefone');

  // "Pedir orçamento de ...": já deixa o serviço selecionado no formulário
  document.querySelectorAll('[data-servico]').forEach((link) => {
    link.addEventListener('click', () => {
      servicoSelect.value = link.dataset.servico;
      setTimeout(() => document.getElementById('nome').focus({ preventScroll: true }), 600);
    });
  });

  // Máscara de telefone: (81) 99999-9999 ou (81) 3333-3333
  const formatPhone = (value) => {
    const d = value.replace(/\D/g, '').slice(0, 11);
    if (d.length === 0) return '';
    if (d.length <= 2) return `(${d}`;
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };
  phone.addEventListener('input', () => { phone.value = formatPhone(phone.value); });

  // Validação com mensagem embaixo de cada campo
  const validators = {
    nome: (v) => (v.trim().length < 2 ? 'Informe o seu nome.' : ''),
    email: (v) => {
      if (!v.trim()) return 'Informe o seu e-mail.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Confira o e-mail: parece estar incompleto.';
    },
    telefone: (v) => {
      const digits = v.replace(/\D/g, '');
      return digits.length === 0 || digits.length >= 10 ? '' : 'Informe o DDD e o número completo.';
    },
    mensagem: (v) => (v.trim().length < 10 ? 'Conte um pouco mais sobre o que você precisa.' : ''),
  };

  const validateField = (input) => {
    const check = validators[input.id];
    if (!check) return true;
    const msg = check(input.value);
    const errorEl = document.getElementById(`${input.id}-erro`);
    if (errorEl) errorEl.textContent = msg;
    input.classList.toggle('invalid', Boolean(msg));
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };

  Object.keys(validators).forEach((id) => {
    const input = document.getElementById(id);
    // Valida ao sair do campo; depois do primeiro erro, revalida enquanto digita
    input.addEventListener('blur', () => { if (input.value) validateField(input); });
    input.addEventListener('input', () => { if (input.classList.contains('invalid')) validateField(input); });
  });

  const showStatus = (msg, type) => {
    status.textContent = msg;
    status.className = `form-status ${type}`.trim();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const inputs = Object.keys(validators).map((id) => document.getElementById(id));
    const results = inputs.map(validateField);
    const firstInvalid = inputs[results.indexOf(false)];
    if (firstInvalid) {
      firstInvalid.focus();
      showStatus('Confira os campos destacados.', 'error');
      return;
    }

    submitBtn.disabled = true;
    showStatus('Enviando…', 'info');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('Falha no envio');

      form.reset();
      showStatus('', '');
      form.hidden = true;
      success.hidden = false;
      success.focus();
    } catch (err) {
      showStatus('Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.', 'error');
    } finally {
      submitBtn.disabled = false;
    }
  });

  againBtn.addEventListener('click', () => {
    success.hidden = true;
    form.hidden = false;
    document.getElementById('nome').focus();
  });

  /* ---------- Ano atual no rodapé ---------- */
  document.getElementById('ano').textContent = new Date().getFullYear();
});
