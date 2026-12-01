// Runs before the page is drawn so it never flashes the wrong theme.
// Uses the visitor's saved choice, otherwise their system setting.
(function () {
  var theme = null;
  try {
    theme = localStorage.getItem('hackout-theme');
  } catch (e) {}
  if (theme !== 'dark' && theme !== 'light') {
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    theme = prefersDark ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', theme);
})();
