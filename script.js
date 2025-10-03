// Theme toggle with persistence in localStorage
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function updateToggleUI(isDark) {
	if (!themeToggle) return;
	themeToggle.setAttribute('aria-pressed', String(Boolean(isDark)));
	themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
}

function setTheme(theme) {
	if (theme === 'dark') {
		root.setAttribute('data-theme', 'dark');
		updateToggleUI(true);
	} else {
		root.removeAttribute('data-theme');
		updateToggleUI(false);
	}
}

// initialize
(function() {
	if (!themeToggle) {
		// No toggle in DOM — respect saved preference or system pref but don't error.
		const saved = localStorage.getItem('theme');
		if (saved) setTheme(saved);
		return;
	}

	const saved = localStorage.getItem('theme');
	if (saved === 'dark' || saved === 'light') {
		setTheme(saved);
	} else {
		// default to system preference
		const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
		setTheme(prefersDark ? 'dark' : 'light');
	}

	themeToggle.addEventListener('click', () => {
		const isDark = root.getAttribute('data-theme') === 'dark';
		const next = isDark ? 'light' : 'dark';
		setTheme(next);
		localStorage.setItem('theme', next);
	});
})();
