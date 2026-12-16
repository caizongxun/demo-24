/* ==========================================================================
   MAISON FLEURIE — Theme Switcher, Seasonal Mood, Budget Planner & Inquiry
   ========================================================================== */
(function () {
  'use strict';

  var THEME_KEY = 'mf_theme_v1';
  var ALLOWED = ['ivory-silk', 'blush-limestone', 'velvet-evening'];
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Persistent 3-Theme Switcher */
  function setTheme(theme) {
    if (ALLOWED.indexOf(theme) === -1) theme = 'ivory-silk';
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    var btns = document.querySelectorAll('[data-theme-pick]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-theme-pick') === theme ? 'true' : 'false');
    }
  }

  setTheme(document.documentElement.getAttribute('data-theme') || 'ivory-silk');
  var tBtns = document.querySelectorAll('[data-theme-pick]');
  for (var i = 0; i < tBtns.length; i++) {
    tBtns[i].addEventListener('click', function () {
      setTheme(this.getAttribute('data-theme-pick'));
    });
  }

  /* 2. Mobile Navigation Drawer */
  var menuBtn = document.getElementById('mfMenuBtn');
  var drawer = document.getElementById('mfMobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var open = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var dLinks = drawer.querySelectorAll('a');
    for (var d = 0; d < dLinks.length; d++) {
      dLinks[d].addEventListener('click', function () {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    }
  }

  /* 3. Interactive Seasonal Palette & Floral Mood Selector */
  var moods = {
    spring: {
      title: 'Spring Garden Rose & Chamomile · April–May',
      detail: 'Heirloom blush roses, sweet pea vines, raw hand-dyed silk ribbons, and sunlit limestone courtyard aperitifs.'
    },
    summer: {
      title: 'Summer Olive Branch & Oatmeal Linen · June–August',
      detail: 'Silver olive boughs, white ranunculus, handmade stoneware chargers, and long twilight dinners under timber pergolas.'
    },
    autumn: {
      title: 'Autumn Fig, Dahlia & Beeswax · September–October',
      detail: 'Cafe au lait dahlias, orchard figs, tall hand-dipped beeswax tapers, and candlelit vineyard barn suppers.'
    }
  };

  var moodBtns = document.querySelectorAll('[data-mood-pick]');
  var moodTitle = document.getElementById('mfMoodTitle');
  var moodDetail = document.getElementById('mfMoodDetail');
  for (var m = 0; m < moodBtns.length; m++) {
    moodBtns[m].addEventListener('click', function () {
      var key = this.getAttribute('data-mood-pick');
      for (var j = 0; j < moodBtns.length; j++) {
        moodBtns[j].setAttribute('aria-pressed', moodBtns[j] === this ? 'true' : 'false');
      }
      if (moods[key] && moodTitle && moodDetail) {
        moodTitle.textContent = moods[key].title;
        moodDetail.textContent = moods[key].detail;
      }
    });
  }

  /* 4. Subtle Botanical Courtyard Parallax */
  var arch = document.querySelector('[data-mf-parallax]');
  if (arch && !prefersReduced) {
    var pTick = false;
    var updateArch = function () {
      pTick = false;
      var r = arch.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var ratio = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      arch.style.setProperty('--mf-parallax', ((ratio - 0.5) * 12).toFixed(2) + 'px');
    };
    window.addEventListener('scroll', function () {
      if (!pTick) { pTick = true; window.requestAnimationFrame(updateArch); }
    }, { passive: true });
    updateArch();
  }

  /* 5. Silk Ribbon Unfurl Editorial Process Reveal */
  var chapters = document.querySelectorAll('[data-mf-chapter]');
  if (chapters.length) {
    if (prefersReduced) {
      for (var c = 0; c < chapters.length; c++) chapters[c].classList.add('is-unfurled');
    } else {
      var cTick = false;
      var updateChapters = function () {
        cTick = false;
        var vh = window.innerHeight || 800;
        for (var k = 0; k < chapters.length; k++) {
          if (chapters[k].getBoundingClientRect().top < vh * 0.9) {
            chapters[k].classList.add('is-unfurled');
          }
        }
      };
      window.addEventListener('scroll', function () {
        if (!cTick) { cTick = true; window.requestAnimationFrame(updateChapters); }
      }, { passive: true });
      updateChapters();
    }
  }

  /* 6. Wedding Weekend Budget & Guest-Flow Estimator */
  var guestsRange = document.getElementById('mfGuestsRange');
  var guestsVal = document.getElementById('mfGuestsVal');
  var formatBtns = document.querySelectorAll('[data-format-mult]');
  var floralBtns = document.querySelectorAll('[data-floral-add]');
  var extrasBtns = document.querySelectorAll('[data-extras-add]');

  var totalOut = document.getElementById('mfTotalOut');
  var perGuestOut = document.getElementById('mfPerGuestOut');
  var leadOut = document.getElementById('mfLeadOut');
  var barVenue = document.getElementById('mfBarVenue');
  var barFloral = document.getElementById('mfBarFloral');
  var barDir = document.getElementById('mfBarDir');

  var formatMult = 1.35; // Two-Day Estate
  var floralAdd = 14500; // Atelier Editorial
  var extrasAdd = 6800;  // Chamber Trio + Film Photo

  function updateBudget() {
    if (!guestsRange) return;
    var guests = parseInt(guestsRange.value, 10);
    var cateringBase = guests * 340 * formatMult;
    var estateBase = 12000 * formatMult;
    var total = Math.round((cateringBase + estateBase + floralAdd + extrasAdd) / 100) * 100;
    var perGuest = Math.round(total / guests);
    var leadMonths = formatMult >= 1.7 ? '12–16 months' : formatMult >= 1.3 ? '9–12 months' : '6–9 months';

    if (guestsVal) guestsVal.textContent = guests + ' guests';
    if (totalOut) totalOut.textContent = '$' + total.toLocaleString('en-US');
    if (perGuestOut) perGuestOut.textContent = '$' + perGuest.toLocaleString('en-US') + ' / guest';
    if (leadOut) leadOut.textContent = leadMonths + ' lead time';

    if (barVenue) barVenue.style.setProperty('--bar-w', Math.min(92, Math.round(44 + (guests / 180) * 44)) + '%');
    if (barFloral) barFloral.style.setProperty('--bar-w', floralAdd >= 22000 ? '86%' : floralAdd >= 14500 ? '66%' : '46%');
    if (barDir) barDir.style.setProperty('--bar-w', extrasAdd > 0 ? '78%' : '54%');
  }

  if (guestsRange) {
    guestsRange.addEventListener('input', updateBudget);
    for (var fb = 0; fb < formatBtns.length; fb++) {
      formatBtns[fb].addEventListener('click', function () {
        formatMult = parseFloat(this.getAttribute('data-format-mult'));
        for (var j = 0; j < formatBtns.length; j++) formatBtns[j].setAttribute('aria-pressed', formatBtns[j] === this ? 'true' : 'false');
        updateBudget();
      });
    }
    for (var fl = 0; fl < floralBtns.length; fl++) {
      floralBtns[fl].addEventListener('click', function () {
        floralAdd = parseInt(this.getAttribute('data-floral-add'), 10);
        for (var j = 0; j < floralBtns.length; j++) floralBtns[j].setAttribute('aria-pressed', floralBtns[j] === this ? 'true' : 'false');
        updateBudget();
      });
    }
    for (var ex = 0; ex < extrasBtns.length; ex++) {
      extrasBtns[ex].addEventListener('click', function () {
        extrasAdd = parseInt(this.getAttribute('data-extras-add'), 10);
        for (var j = 0; j < extrasBtns.length; j++) extrasBtns[j].setAttribute('aria-pressed', extrasBtns[j] === this ? 'true' : 'false');
        updateBudget();
      });
    }
    updateBudget();
  }

  /* 7. Private Consultation Inquiry Form */
  var form = document.getElementById('mfInquiryForm');
  var status = document.getElementById('mfInquiryStatus');
  if (form && status) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var couple = (document.getElementById('mfCoupleName').value || '').trim();
      var email = (document.getElementById('mfCoupleEmail').value || '').trim();
      var season = document.getElementById('mfSeasonSelect').value;
      if (!couple || email.indexOf('@') === -1) {
        status.hidden = false;
        status.textContent = 'Please share your names and email address so our creative director can prepare a private consultation dossier.';
        return;
      }
      var code = 'MF-' + (1800 + ((couple.length * 137 + email.length * 61) % 7900));
      status.hidden = false;
      status.textContent =
        'Dossier ' + code + ' opened for ' + couple + ' (' + season + '). Our studio will respond within 48 hours with estate availability.';
    });
  }
})();
