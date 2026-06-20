(function () {
  var WHATSAPP_NUMBER = '5554999999999';
  var CITY_NAME = "São Francisco de Paula";
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initHeader() {
    var header = document.getElementById('header');
    if (!header) return;
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  function initMenu() {
    var toggle = document.getElementById('menu-toggle');
    var menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      menu.classList.toggle('is-open', !open);
    });

    menu.querySelectorAll('.nav-link, .nav-cta').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      }
    });
  }

  function initReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  function validateField(el) {
    var group = el.closest('.form-group');
    if (!group) return true;
    var valid = el.checkValidity();
    group.classList.toggle('is-invalid', !valid);
    return valid;
  }

  function showToast() {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.classList.add('is-visible');
    setTimeout(function () { toast.classList.remove('is-visible'); }, 3000);
  }

  function buildWhatsAppMessage() {
    var nome = document.getElementById('nome').value.trim();
    var data = document.getElementById('data').value;
    var pessoas = document.getElementById('pessoas').value;
    var interesse = document.getElementById('interesse').value;
    var mensagem = document.getElementById('mensagem').value.trim();

    var msg = 'Olá! Gostaria de agendar uma visita/experiência em ' + CITY_NAME + '.\n\n';
    msg += 'Nome: ' + nome + '\n';
    msg += 'Data desejada: ' + (data ? new Date(data + 'T00:00:00').toLocaleDateString('pt-BR') : '') + '\n';
    msg += 'Número de pessoas: ' + (pessoas || '') + '\n';
    msg += 'Interesse: ' + (interesse || '') + '\n';
    msg += 'Mensagem: ' + mensagem;
    return msg;
  }

  function initWhatsAppForm() {
    var form = document.getElementById('whatsapp-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = document.getElementById('nome');
      if (!validateField(nome)) {
        nome.focus();
        return;
      }
      var msg = buildWhatsAppMessage();
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      showToast();
    });
  }

  function initWhatsAppFloat() {
    var float = document.getElementById('whatsapp-float');
    if (!float) return;
    float.addEventListener('click', function (e) {
      var contact = document.getElementById('contato');
      if (contact && window.scrollY < contact.offsetTop - 200) {
        e.preventDefault();
        var header = document.getElementById('header');
        window.scrollTo({
          top: contact.offsetTop - (header ? header.offsetHeight : 0) - 16,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
        setTimeout(function () {
          var first = document.getElementById('nome');
          if (first) first.focus();
        }, 400);
      }
    });
  }

  initHeader();
  initMenu();
  initReveal();
  initWhatsAppForm();
  initWhatsAppFloat();
})();
