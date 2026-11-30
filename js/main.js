(function () {
  var PLACEHOLDER = 'PASTE_RSVP_URL_HERE';
  var SLACK_URL = 'https://hackclub.enterprise.slack.com/archives/C0CMYGR0AL9';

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
      showToast('RSVPs open soon! Until then, come hang out in <a href="' + SLACK_URL + '" target="_blank" rel="noopener">#hackout</a>.');
    });
  });

  // Remember which steps of the plan are ticked
  var KEY = 'hackout-plan';
  var saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {}

  document.querySelectorAll('.plan input[type="checkbox"]').forEach(function (box) {
    box.checked = !!saved[box.id];
    box.addEventListener('change', function () {
      saved[box.id] = box.checked;
      try {
        localStorage.setItem(KEY, JSON.stringify(saved));
      } catch (e) {}
    });
  });

  // FAQ: slide answers open and closed, one at a time
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq details'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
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
