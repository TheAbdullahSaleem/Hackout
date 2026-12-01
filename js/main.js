(function () {
  var PLACEHOLDER = 'PASTE_RSVP_URL_HERE';
  var SLACK_URL = 'https://hackclub.enterprise.slack.com/archives/C0CMYGR0AL9';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Dark mode toggle (js/theme.js already picked the starting theme)
  var root = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');
  var THEME_KEY = 'hackout-theme';
  var themeTimer;

  function setTheme(theme, save) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    if (save) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {}
    }
  }

  setTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      if (!reduceMotion.matches) {
        root.classList.add('theme-switching');
        clearTimeout(themeTimer);
        themeTimer = setTimeout(function () {
          root.classList.remove('theme-switching');
        }, 400);
      }
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Follow the system setting until the visitor picks a theme themselves
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  function onSystemChange(event) {
    var saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {}
    if (!saved) setTheme(event.matches ? 'dark' : 'light', false);
  }
  if (systemDark.addEventListener) {
    systemDark.addEventListener('change', onSystemChange);
  } else if (systemDark.addListener) {
    systemDark.addListener(onSystemChange);
  }

  // RSVP links
  var rsvpUrl = (document.documentElement.getAttribute('data-rsvp-url') || '').trim();
  var rsvpReady = /^https?:\/\//i.test(rsvpUrl) && rsvpUrl.indexOf(PLACEHOLDER) === -1;

  var toast = document.getElementById('toast');
  var toastTimer;

  function showToast(html) {
    toast.innerHTML = html;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 5000);
  }

  document.querySelectorAll('[data-rsvp]').forEach(function (link) {
    if (rsvpReady) {
      link.href = rsvpUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      return;
    }
    link.addEventListener('click', function (event) {
      event.preventDefault();
      showToast('RSVPs open soon! Until then, come say hi in <a href="' + SLACK_URL + '" target="_blank" rel="noopener">#hackout</a>.');
    });
  });

  // FAQ: slide answers open and closed, one at a time
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq details'));
  var canAnimate = typeof Element.prototype.animate === 'function';

  function openItem(item) {
    var answer = item.querySelector('p');
    faqItems.forEach(function (other) {
      if (other !== item && other.open) closeItem(other);
    });
    item.open = true;
    item.classList.add('is-open');
    if (!canAnimate || reduceMotion.matches) return;
    var height = answer.offsetHeight;
    answer.animate(
      [
        { height: '0px', opacity: 0, transform: 'translateY(-6px)' },
        { height: height + 'px', opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: 300, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' }
    );
  }

  function closeItem(item) {
    var answer = item.querySelector('p');
    item.classList.remove('is-open');
    if (!canAnimate || reduceMotion.matches) {
      item.open = false;
      return;
    }
    var height = answer.offsetHeight;
    var anim = answer.animate(
      [
        { height: height + 'px', opacity: 1 },
        { height: '0px', opacity: 0 }
      ],
      { duration: 220, easing: 'ease-in' }
    );
    anim.onfinish = function () {
      if (!item.classList.contains('is-open')) item.open = false;
    };
  }

  faqItems.forEach(function (item) {
    if (item.open) item.classList.add('is-open');
    item.querySelector('summary').addEventListener('click', function (event) {
      event.preventDefault();
      if (item.classList.contains('is-open')) {
        closeItem(item);
      } else {
        openItem(item);
      }
    });
  });
})();
