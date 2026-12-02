// Runs before the page is drawn so it never flashes the wrong theme.
// Uses the visitor's saved choice, otherwise the dark chalk-slate theme.
(function () {
  var theme = null;
  try {
    theme = localStorage.getItem('hackout-theme');
  } catch (e) {}
  if (theme !== 'dark' && theme !== 'light') theme = 'dark';
  document.documentElement.setAttribute('data-theme', theme);
})();
