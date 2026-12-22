(function () {
  try {
    var saved = window.localStorage.getItem('urbanbuild_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (_) {}
})();
