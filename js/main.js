/* =============================================
   ŠD Tek je lek – Main JavaScript
   ============================================= */

(function () {
  'use strict';

  /* ========= SMOOTH SCROLL WITH 68px NAV OFFSET ========= */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var offset = 68;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
      closeNav();
    });
  });

  /* ========= RECORDS TABS ========= */
  var tabButtons = document.querySelectorAll('.rec-tab');
  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tab = this.getAttribute('data-tab');
      var tabM = document.getElementById('tab-m');
      var tabF = document.getElementById('tab-f');
      if (tabM) tabM.style.display = tab === 'm' ? 'block' : 'none';
      if (tabF) tabF.style.display = tab === 'f' ? 'block' : 'none';
      tabButtons.forEach(function (b) { b.classList.remove('on'); });
      this.classList.add('on');
    });
  });

  /* ========= MOBILE NAV TOGGLE ========= */
  var hbg = document.getElementById('hbg');
  if (hbg) {
    hbg.addEventListener('click', toggleNav);
  }

  function toggleNav() {
    var nm = document.getElementById('nm');
    if (nm) nm.classList.toggle('open');
  }

  function closeNav() {
    var nm = document.getElementById('nm');
    if (nm) nm.classList.remove('open');
  }

  // Close mobile nav on link click
  var mobileLinks = document.querySelectorAll('.nav-mobile a:not(.mob-dd-trigger)');
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  /* ========= MOBILE DROPDOWN TOGGLES ========= */
  document.querySelectorAll('.mob-dd-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      this.classList.toggle('mob-dd-open');
      var dd = this.nextElementSibling;
      if (dd && dd.classList.contains('mob-dd')) {
        dd.classList.toggle('mob-dd-vis');
      }
    });
  });

  // Close mobile nav when clicking a mobile dropdown child link
  document.querySelectorAll('.mob-dd a').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  /* ========= SCROLL ANIMATIONS (FADE-UP) ========= */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fu').forEach(function (el) {
    observer.observe(el);
  });

  /* ========= NAV SHADOW ON SCROLL ========= */
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    if (nav) {
      nav.style.boxShadow = window.scrollY > 20
        ? '0 2px 20px rgba(0,0,0,.08)'
        : 'none';
    }
  });

  /* ========= NEWS CATEGORY FILTERS ========= */
  var filterBtns = document.querySelectorAll('.news-filter');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = this.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.remove('on'); });
        this.classList.add('on');

        document.querySelectorAll('.news-card[data-cat]').forEach(function (card) {
          if (cat === 'vse' || card.getAttribute('data-cat') === cat) {
            card.classList.remove('hide-card');
          } else {
            card.classList.add('hide-card');
          }
        });
      });
    });
  }

  /* ========= NEWS CARD EXPAND/COLLAPSE ========= */
  document.querySelectorAll('.news-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return; // don't interfere with links inside
      var wasExpanded = this.classList.contains('expanded');
      // collapse all others
      document.querySelectorAll('.news-card.expanded').forEach(function (c) {
        c.classList.remove('expanded');
      });
      // toggle clicked
      if (!wasExpanded) {
        this.classList.add('expanded');
        // scroll into view smoothly
        setTimeout(function () {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 50);
      }
    });
  });

  /* ========= CONTACT FORM ========= */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var submitBtn = form.querySelector('.btn-sub');
      var msgEl = document.getElementById('form-msg');
      var originalText = submitBtn.textContent;

      var formData = {
        ime: form.querySelector('[name="ime"]').value.trim(),
        priimek: form.querySelector('[name="priimek"]').value.trim(),
        email: form.querySelector('[name="email"]').value.trim(),
        telefon: form.querySelector('[name="telefon"]').value.trim(),
        program: form.querySelector('[name="program"]').value,
        sporocilo: form.querySelector('[name="sporocilo"]').value.trim()
      };

      if (!formData.ime || !formData.priimek || !formData.email) {
        showMsg(msgEl, 'error', 'Prosimo, izpolnite vsa obvezna polja.');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Pošiljam...';

      fetch('https://formspree.io/f/YOUR_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: formData.ime + ' ' + formData.priimek,
          email: formData.email,
          phone: formData.telefon,
          program: formData.program,
          message: formData.sporocilo
        })
      })
        .then(function (response) {
          if (response.ok) {
            showMsg(msgEl, 'success', 'Hvala! Vaše povpraševanje je bilo uspešno poslano. Odgovorili vam bomo v 48 urah.');
            form.reset();
          } else {
            mailtoFallback(formData);
          }
        })
        .catch(function () {
          mailtoFallback(formData);
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        });
    });
  }

  function showMsg(el, type, text) {
    if (!el) return;
    el.className = 'form-msg ' + type;
    el.textContent = text;
    el.style.display = 'block';
    setTimeout(function () { el.style.display = 'none'; }, 8000);
  }

  function mailtoFallback(data) {
    var subject = encodeURIComponent('Povpraševanje – ' + data.ime + ' ' + data.priimek);
    var body = encodeURIComponent(
      'Ime: ' + data.ime + ' ' + data.priimek + '\n' +
      'E-mail: ' + data.email + '\n' +
      'Telefon: ' + (data.telefon || '/') + '\n' +
      'Program: ' + data.program + '\n' +
      'Sporočilo: ' + (data.sporocilo || '/') + '\n'
    );
    window.location.href = 'mailto:sdtekjelek@gmail.com?subject=' + subject + '&body=' + body;

    var msgEl = document.getElementById('form-msg');
    showMsg(msgEl, 'success', 'Odpira se vaš e-mail odjemalec. Če se ne odpre, pišite na sdtekjelek@gmail.com.');
  }

})();
