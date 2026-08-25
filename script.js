(function () {
  const root = document.documentElement;
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeLabel = document.querySelector('[data-theme-label]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.querySelector('#mobile-nav');
  const year = document.querySelector('[data-year]');
  const themeStorageKey = 'nitin-ponytail-theme-v2';

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    themeLabel.textContent = theme === 'dark' ? '* light mode' : '* dark mode';

    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
      // File URLs may block storage; the current theme still works.
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(themeStorageKey);
  } catch (error) {
    savedTheme = null;
  }

  if (savedTheme === 'dark' || savedTheme === 'light') {
    setTheme(savedTheme);
  }

  themeToggle.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  menuToggle.addEventListener('click', function () {
    const isOpen = menuToggle.classList.toggle('is-open');
    mobileNav.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('[data-mobile-link]').forEach(function (link) {
    link.addEventListener('click', function () {
      menuToggle.classList.remove('is-open');
      mobileNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  year.textContent = new Date().getFullYear();
})();
