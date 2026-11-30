(function () {
  var PLACEHOLDER = 'PASTE_RSVP_URL_HERE';
  var SLACK_URL = 'https://hackclub.enterprise.slack.com/archives/C0CMYGR0AL9';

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
      showToast('RSVPs open soon. Until then, join <a href="' + SLACK_URL + '" target="_blank" rel="noopener">#hackout</a>.');
    });
  });

  // Keep only one FAQ item open at a time.
  var faqItems = document.querySelectorAll('.faq details');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
