(function(){
  "use strict";

  // ---------- ТЕМА ----------
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');

  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    body.classList.add('light-theme');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  } else {
    body.classList.remove('light-theme');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    if (isLight) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
      localStorage.setItem('portfolio-theme', 'dark');
    }
    themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => themeToggle.style.transform = '', 120);
  });

  // ---------- TOAST ----------
  const toast = document.getElementById('liveToast');
  const toastText = document.getElementById('toastText');
  let toastTimeout;

  function showToast(message, icon = 'fa-paper-plane') {
    if (toastTimeout) clearTimeout(toastTimeout);
    toastText.innerHTML = message;
    const iconEl = toast.querySelector('i');
    if (iconEl) {
      iconEl.className = `fas ${icon}`;
    }
    toast.classList.add('show');
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // ---------- ФУНКЦИЯ ОТКРЫТИЯ НОВОЙ СТРАНИЦЫ С ИНФОРМАЦИЕЙ (ОФИЦИАЛЬНЫЕ ТЕКСТЫ) ----------
  function openStagePage(stage) {
    const titles = {
      research: 'Исследование',
      design: 'Дизайн',
      layout: 'Вёрстка',
      development: 'Разработка'
    };
    
    // НОВЫЕ ОФИЦИАЛЬНЫЕ ОПИСАНИЯ
    const descriptions = {
      research: 'Цель этапа — определить концепцию, целевую аудиторию и функциональные требования к веб-ресурсу. Основные задачи: анализ конкурентной среды и существующих аналогов; формирование технического задания и структуры проекта; определение ключевых метрик эффективности (KPI). Результат: документированная стратегия, на основе которой разрабатываются дизайн и функционал.',
      design: 'Цель этапа — создание визуальной концепции, соответствующей задачам бренда и ожиданиям пользователей. Основные задачи: разработка прототипов и информационной архитектуры; создание UI-кита (цветовая гамма, типографика, интерактивные элементы); проектирование адаптивных макетов для различных устройств. Результат: готовые макеты страниц, утверждённые заказчиком и переданные на вёрстку.',
      layout: 'Цель этапа — преобразование графических макетов в HTML/CSS-код, обеспечивающий корректное отображение в браузерах. Основные задачи: семантическая разметка контента с использованием современных стандартов HTML5; реализация адаптивного дизайна с помощью медиазапросов, Flexbox и Grid Layout; кроссбраузерное тестирование и оптимизация скорости загрузки. Результат: статическая версия сайта, готовая к интеграции интерактивных элементов.',
      development: 'Цель этапа — внедрение динамического поведения и функциональных возможностей на стороне клиента. Основные задачи: написание скриптов на JavaScript для обработки пользовательских действий; интеграция с внешними сервисами и API (при необходимости); оптимизация производительности и обеспечение доступности интерфейса. Результат: полнофункциональное веб-приложение, готовое к развёртыванию на хостинге.'
    };

    const icons = {
      research: 'fa-magnifying-glass',
      design: 'fa-pen-ruler',
      layout: 'fa-code',
      development: 'fa-gears'
    };
    
    const title = titles[stage] || 'Этап';
    const desc = descriptions[stage] || 'Подробная информация.';
    const iconClass = icons[stage] || 'fa-circle-info';

    const win = window.open('', '_blank');
    const currentTheme = body.classList.contains('light-theme') ? 'light-theme' : '';
    
    win.document.write(`
      <!DOCTYPE html>
      <html lang="ru">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} · web.stages</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600;14..32,700&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
        <style>
          * { margin:0; padding:0; box-sizing:border-box; }
          body {
            font-family: 'Inter', sans-serif;
            background-color: #0b0e14;
            color: #f0f3f8;
            line-height: 1.5;
            transition: background-color 0.4s, color 0.3s;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
          }
          body.light-theme {
            background-color: #f5f7fc;
            color: #121826;
          }
          .page-card {
            max-width: 700px;
            background: rgba(20, 26, 38, 0.7);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 48px;
            padding: 48px 40px;
            box-shadow: 0 40px 60px -20px #00000080;
            text-align: left;
          }
          body.light-theme .page-card {
            background: rgba(255,255,255,0.8);
            border: 1px solid rgba(0,0,0,0.04);
            box-shadow: 0 30px 50px -10px rgba(0,0,0,0.1);
          }
          .back-link {
            display: inline-block;
            margin-bottom: 30px;
            color: #a788ff;
            text-decoration: none;
            font-weight: 500;
          }
          body.light-theme .back-link { color: #5f3dc9; }
          .page-icon {
            font-size: 3.5rem;
            color: #a788ff;
            margin-bottom: 20px;
            text-align: center;
          }
          body.light-theme .page-icon { color: #5f3dc9; }
          h1 {
            font-size: 3rem;
            font-weight: 700;
            letter-spacing: -0.02em;
            margin-bottom: 20px;
            text-align: center;
          }
          .desc {
            font-size: 1.1rem;
            color: #b1b9d0;
            margin-bottom: 40px;
            line-height: 1.6;
          }
          body.light-theme .desc { color: #3a4050; }
          .theme-toggle-page {
            background: transparent;
            border: 1px solid #a788ff;
            color: #e0e6f0;
            padding: 12px 28px;
            border-radius: 60px;
            cursor: pointer;
            font-weight: 600;
            backdrop-filter: blur(8px);
            display: block;
            margin: 0 auto;
          }
          body.light-theme .theme-toggle-page {
            border-color: #5f3dc9;
            color: #1e1f2c;
          }
        </style>
      </head>
      <body class="${currentTheme}">
        <div class="page-card">
          <a href="#" class="back-link" onclick="window.close(); return false;"><i class="fas fa-arrow-left"></i> Назад</a>
          <div class="page-icon"><i class="fas ${iconClass}"></i></div>
          <h1>${title}</h1>
          <p class="desc">${desc}</p>
          <button class="theme-toggle-page" id="innerThemeToggle">
            <i class="fas ${body.classList.contains('light-theme') ? 'fa-sun' : 'fa-moon'}"></i> 
            Переключить тему
          </button>
        </div>
        <script>
          const innerBody = document.body;
          const btn = document.getElementById('innerThemeToggle');
          const icon = btn.querySelector('i');
          btn.addEventListener('click', () => {
            innerBody.classList.toggle('light-theme');
            const isLight = innerBody.classList.contains('light-theme');
            icon.className = 'fas ' + (isLight ? 'fa-sun' : 'fa-moon');
          });
        <\/script>
      </body>
      </html>
    `);
    win.document.close();
  }

  // ---------- ОБРАБОТЧИКИ НАВИГАЦИИ И КНОПОК ----------
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      if (page) {
        openStagePage(page);
      }
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      showToast(`📂 Открыта страница: ${link.textContent}`, 'fa-compass');
    });
  });

  const cardBtns = document.querySelectorAll('.card-btn');
  cardBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const stage = this.dataset.stage;
      if (stage) {
        openStagePage(stage);
      }
      this.style.transform = 'scale(0.96)';
      setTimeout(() => this.style.transform = '', 120);
    });
  });

  const exploreBtn = document.getElementById('exploreBtn');
  exploreBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.stages-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    exploreBtn.style.transform = 'scale(0.96)';
    setTimeout(() => exploreBtn.style.transform = '', 150);
    showToast('✨ Прокручиваем к этапам...', 'fa-arrow-down');
  });

  // Умная кнопка "Связаться" (Telegram)
  const contactBtn = document.getElementById('contactButton');
  contactBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const username = 'keenwiix';
    const tgAppLink = `tg://resolve?domain=${username}`;

    const start = Date.now();
    window.location.href = tgAppLink;

    setTimeout(() => {
      if (Date.now() - start < 1200) {
        showToast(`📋 Мой Telegram: @${username} (скопируй и вставь в поиск)`, 'fa-copy');
      } else {
        showToast(`🚀 Открываю Telegram: @${username}`, 'fa-paper-plane');
      }
    }, 800);

    contactBtn.style.transform = 'scale(0.97)';
    setTimeout(() => contactBtn.style.transform = '', 150);
    if (navigator.vibrate) navigator.vibrate(15);
  });

  // Двойной клик по логотипу
  const logo = document.querySelector('.logo');
  logo.addEventListener('dblclick', () => {
    body.classList.add('light-theme');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
    localStorage.setItem('portfolio-theme', 'light');
    showToast('🌞 Тема переключена двойным кликом!', 'fa-sun');
    logo.style.transform = 'scale(1.1)';
    setTimeout(() => logo.style.transform = '', 200);
  });

  // Анимация появления карточек
  window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.stage-card');
    cards.forEach((card, idx) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.5s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, idx * 80);
    });
    setTimeout(() => {
      showToast('👋 Добро пожаловать! Исследуйте этапы создания сайта.', 'fa-hand-peace');
    }, 300);
  });

  // Эффект движения мыши в hero
  const hero = document.querySelector('.hero');
  hero.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const x = Math.round((clientX / window.innerWidth) * 100);
    const y = Math.round((clientY / window.innerHeight) * 100);
    hero.style.background = `radial-gradient(circle at ${x}% ${y}%, #a788ff08, transparent 70%)`;
  });
  hero.addEventListener('mouseleave', () => {
    hero.style.background = 'transparent';
  });

})();
