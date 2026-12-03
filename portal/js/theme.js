// Runs before the page draws. Shares the saved choice with the landing page.
(function () {
  var theme = null;
  try {
    theme = localStorage.getItem('hackout-theme');
  } catch (e) {}
  if (theme !== 'dark' && theme !== 'light') theme = 'dark';
  document.documentElement.setAttribute('data-theme', theme);
})();
