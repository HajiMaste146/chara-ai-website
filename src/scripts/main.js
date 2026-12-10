import '../styles/generated.css';
import '../styles/fonts.css';
import { APP_LINKS } from './links.js';
import { applyLanguage, STORAGE_KEY, translations } from './i18n.js';

const languageButtons = document.querySelectorAll('#lang-id, #lang-en');
const menuButton = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && Object.hasOwn(translations, saved) ? saved : 'id';
  } catch {
    return 'id';
  }
}

function changeLanguage(language) {
  const lang = applyLanguage(language);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Language switching still works when storage is unavailable.
  }
  if (menuButton) updateMenuLabel(menuButton.getAttribute('aria-expanded') === 'true');
}

function updateMenuLabel(isOpen) {
  if (!menuButton) return;
  const lang = document.documentElement.lang === 'en' ? 'en' : 'id';
  const labelKey = isOpen ? 'menu_close' : 'menu_open';
  const label = translations[lang][labelKey];
  menuButton.setAttribute('aria-label', label);
  menuButton.querySelector('.sr-only')?.replaceChildren(document.createTextNode(label));
  const icon = menuButton.querySelector('.material-symbols-outlined');
  if (icon) icon.textContent = isOpen ? 'close' : 'menu';
}

function setMobileMenu(isOpen) {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.classList.toggle('hidden', !isOpen);
  mobileMenu.inert = !isOpen;
  updateMenuLabel(isOpen);
  if (isOpen) mobileMenu.querySelector('a')?.focus({ preventScroll: true });
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => changeLanguage(button.id.slice(5)));
});

menuButton?.addEventListener('click', () => {
  setMobileMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMobileMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMobileMenu(false);
    menuButton.focus();
  }
});

document.querySelectorAll('.faq-item').forEach((item) => {
  const summary = item.querySelector('.faq-summary');
  item.addEventListener('toggle', () => {
    summary?.setAttribute('aria-expanded', String(item.open));
    if (item.open) {
      document.querySelectorAll('.faq-item[open]').forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});

const downloadStatus = document.getElementById('download-status');
const configuredLinks = { apk: APP_LINKS.apkDriveUrl, play: APP_LINKS.playStoreUrl };

document.querySelectorAll('[data-app-link]').forEach((link) => {
  const url = configuredLinks[link.dataset.appLink]?.trim();
  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return;
  }

  link.addEventListener('click', (event) => {
    event.preventDefault();
    if (downloadStatus) downloadStatus.hidden = false;
    if (mobileMenu?.contains(link)) setMobileMenu(false);
  });
  link.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    link.click();
  });
});

const sectionLinks = document.querySelectorAll('.nav-link[href^="#"]');
if ('IntersectionObserver' in window && sectionLinks.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const isCurrent = link.hash === `#${entry.target.id}`;
        link.classList.toggle('is-current', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-25% 0px -65% 0px' });

  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
}

changeLanguage(readSavedLanguage());
