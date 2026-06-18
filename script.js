/* ============================================================
   Невский — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ----- Current year in footer ----- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- Header background on scroll ----- */
  var header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----- Mobile burger menu ----- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ----- Reveal on scroll ----- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ----- Car brands & models data ----- */
  var carData = {
    'Lada': ['Granta', 'Vesta', 'XRAY', 'Largus', 'Niva', 'Kalina', 'Priora'],
    'Toyota': ['Camry', 'Corolla', 'RAV4', 'Land Cruiser', 'Highlander', 'Avensis', 'Prius'],
    'Kia': ['Rio', 'Sportage', 'Ceed', 'Optima', 'Sorento', 'Cerato', 'Soul'],
    'Hyundai': ['Solaris', 'Creta', 'Tucson', 'Santa Fe', 'Elantra', 'i30', 'Sonata'],
    'Volkswagen': ['Polo', 'Tiguan', 'Passat', 'Golf', 'Touareg', 'Jetta', 'Teramont'],
    'Skoda': ['Octavia', 'Rapid', 'Kodiaq', 'Superb', 'Karoq', 'Fabia'],
    'Nissan': ['Qashqai', 'X-Trail', 'Almera', 'Juke', 'Murano', 'Terrano'],
    'Renault': ['Logan', 'Duster', 'Sandero', 'Kaptur', 'Arkana', 'Megane'],
    'BMW': ['3 series', '5 series', '7 series', 'X3', 'X5', 'X6', 'X1'],
    'Mercedes-Benz': ['C-class', 'E-class', 'S-class', 'GLC', 'GLE', 'A-class'],
    'Audi': ['A3', 'A4', 'A6', 'Q3', 'Q5', 'Q7', 'A5'],
    'Mazda': ['3', '6', 'CX-5', 'CX-30', 'CX-9', 'MX-5'],
    'Ford': ['Focus', 'Mondeo', 'Kuga', 'Explorer', 'Fiesta', 'EcoSport'],
    'Chevrolet': ['Cruze', 'Aveo', 'Niva', 'Lacetti', 'Captiva', 'Tahoe'],
    'Honda': ['Civic', 'CR-V', 'Accord', 'Pilot', 'HR-V'],
    'Geely': ['Coolray', 'Atlas', 'Tugella', 'Monjaro', 'Emgrand'],
    'Chery': ['Tiggo 4', 'Tiggo 7', 'Tiggo 8', 'Arrizo'],
    'Haval': ['Jolion', 'F7', 'F7x', 'Dargo', 'H9'],
    'Mitsubishi': ['Outlander', 'ASX', 'Pajero', 'Lancer', 'Eclipse Cross'],
    'Volvo': ['XC60', 'XC90', 'XC40', 'S60', 'S90'],
    'Другая марка': []
  };

  var brandInput = document.getElementById('brand');
  var brandsList = document.getElementById('brands');
  var modelInput = document.getElementById('model');
  var modelsList = document.getElementById('models');

  /* Fill brands datalist */
  if (brandsList) {
    Object.keys(carData).forEach(function (brand) {
      var opt = document.createElement('option');
      opt.value = brand;
      brandsList.appendChild(opt);
    });
  }

  /* Update models when brand changes */
  function updateModels() {
    if (!modelsList) return;
    modelsList.innerHTML = '';
    var brand = brandInput.value.trim();
    var models = carData[brand];
    if (models && models.length) {
      models.forEach(function (m) {
        var opt = document.createElement('option');
        opt.value = m;
        modelsList.appendChild(opt);
      });
      modelInput.placeholder = 'Выберите модель или введите вручную';
    } else {
      modelInput.placeholder = 'Введите модель';
    }
  }
  if (brandInput) {
    brandInput.addEventListener('input', updateModels);
    brandInput.addEventListener('change', updateModels);
  }

  /* ----- Phone input light formatting ----- */
  var phone = document.getElementById('phone');
  if (phone) {
    phone.addEventListener('input', function () {
      var digits = phone.value.replace(/\D/g, '');
      if (digits.startsWith('8')) digits = '7' + digits.slice(1);
      if (digits.startsWith('9')) digits = '7' + digits;
      digits = digits.slice(0, 11);
      var out = '';
      if (digits.length > 0) out = '+7';
      if (digits.length > 1) out += ' (' + digits.slice(1, 4);
      if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
      if (digits.length >= 7) out += '-' + digits.slice(7, 9);
      if (digits.length >= 9) out += '-' + digits.slice(9, 11);
      phone.value = out;
    });
  }

  /* ----- Form submit (stub) ----- */
  var form = document.getElementById('orderForm');
  var success = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var valid = true;
      ['name', 'phone', 'service'].forEach(function (id) {
        var field = document.getElementById(id);
        if (!field.value.trim()) {
          field.classList.add('invalid');
          valid = false;
        } else {
          field.classList.remove('invalid');
        }
      });

      var email = document.getElementById('email');
      if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add('invalid');
        valid = false;
      } else {
        email.classList.remove('invalid');
      }

      if (!valid) return;

      /* --- Заглушка: здесь заявка "уходит" менеджеру ---
         Реальную отправку легко подключить позже:
         замените блок ниже на fetch('/api/lead', { method:'POST', body: ... })
         или интеграцию с Formspree / Telegram-ботом / e-mail. */
      var lead = {
        name: form.name.value,
        phone: form.phone.value,
        email: form.email.value,
        service: form.service.value,
        brand: form.brand.value,
        model: form.model.value,
        comment: form.comment.value
      };
      console.log('Новая заявка (заглушка):', lead);

      success.hidden = false;
      form.querySelector('.form__submit').textContent = 'Отправлено';
      form.querySelector('.form__submit').disabled = true;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });

      setTimeout(function () {
        form.reset();
        if (modelsList) modelsList.innerHTML = '';
      }, 600);
    });
  }
})();
