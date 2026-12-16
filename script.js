const themeButton = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const themeLabel = themeButton?.querySelector('.theme-label');

function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  if (themeButton) {
    themeButton.setAttribute('aria-pressed', String(isDark));
    themeButton.setAttribute('aria-label', isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
    if (themeLabel) themeLabel.textContent = isDark ? 'Light Mode / Theme' : 'Dark Mode / Theme';
  }

  if (themeMeta) {
    themeMeta.content = isDark ? '#15231f' : '#effbf5';
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('portfolio-theme');
} catch {
  // Theme switching still works if storage is disabled.
}
applyTheme(savedTheme === 'dark');

themeButton?.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark');
  applyTheme(isDark);
  try {
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  } catch {
    // Theme switching still works if storage is disabled.
  }
});
