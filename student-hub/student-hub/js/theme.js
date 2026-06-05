// Theme toggle — persists across pages
function toggleTheme() {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('shub_theme', isDark ? 'dark' : 'light');
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.textContent = isDark ? '☀️' : '🌙';
  });
}

// Apply saved theme on load
(function () {
  const saved = localStorage.getItem('shub_theme');
  if (saved === 'dark') {
    document.body.classList.add('dark');
    document.querySelectorAll('.theme-btn').forEach(btn => btn.textContent = '☀️');
  }
})();
