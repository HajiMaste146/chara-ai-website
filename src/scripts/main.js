import '../styles/generated.css';
import '../styles/fonts.css';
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

const previewTabs = [...document.querySelectorAll('[role="tab"][data-preview-target]')];
const previewImage = document.getElementById('app-preview-image');
const previewCaption = document.getElementById('app-preview-caption');
const previewPanel = document.getElementById('app-preview-panel');

function selectPreview(tab, moveFocus = false) {
  if (!tab || !previewImage || !previewCaption || !previewPanel) return;
  previewTabs.forEach((candidate) => {
    const selected = candidate === tab;
    candidate.setAttribute('aria-selected', String(selected));
    candidate.tabIndex = selected ? 0 : -1;
    candidate.classList.toggle('is-active', selected);
  });
  previewImage.src = tab.dataset.previewTarget;
  previewImage.dataset.i18nAlt = tab.dataset.previewAlt;
  previewCaption.dataset.i18n = tab.dataset.previewCaption;
  previewPanel.setAttribute('aria-labelledby', tab.id);
  applyLanguage(document.documentElement.lang);
  if (moveFocus) tab.focus();
}

previewTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectPreview(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home' ? 0
      : event.key === 'End' ? previewTabs.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + previewTabs.length) % previewTabs.length;
    selectPreview(previewTabs[nextIndex], true);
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
