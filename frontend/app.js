// ─── Toast ────────────────────────────────────────────────────────────────────
function showToast(message, type = 'info') {
  const c = document.getElementById('toast-container');
  if (!c) return;
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = message;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ─── Translations ─────────────────────────────────────────────────────────────
const TRANSLATIONS = {
  kn: {
    'nav.register': '+ ನೋಂದಣಿ', 'nav.myAccount': 'ನನ್ನ ಖಾತೆ',
    'nav.back': '← ಹಿಂದೆ', 'nav.logout': 'ಲಾಗ್ ಔಟ್', 'nav.lang': 'English',
    'bnav.home': 'ಮುಖ್ಯಪುಟ', 'bnav.register': 'ನೋಂದಣಿ', 'bnav.account': 'ನನ್ನ ಖಾತೆ',
    'hero.title': 'ಹತ್ತಿರದ ಕೆಲಸಗಾರರು',
    'hero.sub': 'ನಿಮ್ಮ ಏರಿಯಾದಲ್ಲಿ ಇಂದು ಲಭ್ಯವಿರುವ ಕೆಲಸಗಾರರು',
    'live.loading': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    'f.all': '🔍 ಎಲ್ಲರೂ', 'f.cleaning': '🧹 ಮನೆಕೆಲಸ', 'f.gardening': '🌱 ತೋಟಗಾರಿಕೆ',
    'f.cooking': '🍳 ಅಡುಗೆ', 'f.security': '🛡️ ಕಾವಲು', 'f.plumbing': '🔧 ಪ್ಲಂಬಿಂಗ್',
    'card.avail': '✅ ಇಂದು ಲಭ್ಯ', 'card.unavail': '❌ ಲಭ್ಯವಿಲ್ಲ',
    'card.call': '📞 ಕರೆ ಮಾಡಿ', 'card.perday': '/ದಿನ',
    'card.noWorkers': 'ಈ ವಿಭಾಗದಲ್ಲಿ ಯಾರೂ ನೋಂದಾಯಿಸಿಲ್ಲ.',
    'card.error': 'ಸರ್ವರ್ ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'card.thanks': 'ಧನ್ಯವಾದ! ರೇಟಿಂಗ್ ದಾಖಲಾಗಿದೆ 👍',
    'status.avail': 'ಲಭ್ಯ', 'status.unavail': 'ಲಭ್ಯವಿಲ್ಲ',
    'skill.cleaning': 'ಮನೆಕೆಲಸ', 'skill.gardening': 'ತೋಟಗಾರಿಕೆ',
    'skill.cooking': 'ಅಡುಗೆ', 'skill.security': 'ಕಾವಲು',
    'skill.plumbing': 'ಪ್ಲಂಬಿಂಗ್', 'skill.other': 'ಇತರೆ',
    'reg.title': '➕ ಹೊಸ ನೋಂದಣಿ',
    'reg.subtitle': 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ — ಕೆಲಸ ಸಿಗಲಿ!',
    'reg.name': 'ಹೆಸರು *', 'reg.namePh': 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು',
    'reg.phone': 'ಮೊಬೈಲ್ ನಂಬರ್ *', 'reg.phonePh': '10 ಅಂಕಿ ಮೊಬೈಲ್ ನಂಬರ್',
    'reg.skill': 'ಕೌಶಲ / ಕೆಲಸದ ವಿಧ *', 'reg.skillPh': 'ಕೆಲಸ ಆಯ್ಕೆ ಮಾಡಿ',
    'reg.area': 'ಏರಿಯಾ / ಬೀದಿ *', 'reg.areaPh': 'ಉದಾ: ಗಾಂಧಿ ನಗರ, 5ನೇ ಮುಖ್ಯರಸ್ತೆ',
    'reg.rate': 'ದಿನದ ಕೂಲಿ (₹) *', 'reg.ratePh': 'ಉದಾ: 400',
    'reg.pin': '4 ಅಂಕಿಯ PIN *', 'reg.pinPh': 'ನೀವೇ ಆಯ್ಕೆ ಮಾಡಿ',
    'reg.pinHint': '⚠️ ಈ PIN ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. ಇದು ನಿಮ್ಮ ಲಾಗಿನ್ ಪಾಸ್‌ವರ್ಡ್.',
    'reg.submit': '✅ ನೋಂದಣಿ ಮಾಡಿ', 'reg.submitting': '⏳ ದಾಖಲಾಗುತ್ತಿದೆ...',
    'reg.successTitle': 'ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ!',
    'reg.successMsg': 'ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಲಾಗಿದೆ. ಇನ್ನು ಅವೇಲಬಿಲಿಟಿ ಟಾಗಲ್ ಮಾಡಿ.',
    'reg.goDash': '👤 ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ',
    'reg.alreadyReg': 'ಈಗಾಗಲೇ ನೋಂದಣಿ ಆಗಿದ್ದೀರಾ? ಲಾಗಿನ್ ಮಾಡಿ →',
    'sk.cleaning': '🧹 ಮನೆಕೆಲಸ (Cleaning)', 'sk.gardening': '🌱 ತೋಟಗಾರಿಕೆ (Gardening)',
    'sk.cooking': '🍳 ಅಡುಗೆ (Cooking)', 'sk.security': '🛡️ ಕಾವಲು (Security)',
    'sk.plumbing': '🔧 ಪ್ಲಂಬಿಂಗ್ (Plumbing)', 'sk.other': '👷 ಇತರೆ (Other)',
    'dash.loginTitle': '🔐 ಲಾಗಿನ್',
    'dash.loginSub': 'ನಿಮ್ಮ ಮೊಬೈಲ್ ನಂಬರ್ ಮತ್ತು PIN ನಮೂದಿಸಿ',
    'dash.phoneLbl': 'ಮೊಬೈಲ್ ನಂಬರ್', 'dash.phonePh': '10 ಅಂಕಿ ನಂಬರ್',
    'dash.pinLbl': 'PIN (4 ಅಂಕಿ)', 'dash.pinPh': 'ನೀವು ನೋಂದಣಿ ಮಾಡಿದ PIN',
    'dash.loginBtn': 'ಲಾಗಿನ್ ಮಾಡಿ →', 'dash.loggingIn': '⏳ ಲಾಗಿನ್...',
    'dash.newReg': 'ಹೊಸ ನೋಂದಣಿ ಮಾಡಿ ➕',
    'dash.rateLabel': 'ದಿನದ ಕೂಲಿ', 'dash.thumbsLabel': 'ಥಂಬ್ಸ್ ಅಪ್ 👍', 'dash.areaLabel': 'ಏರಿಯಾ',
    'dash.availOn': '✅ ಇಂದು ಲಭ್ಯ — ಕೆಲಸ ಕೊಡುವವರು ನಿಮ್ಮನ್ನು ನೋಡಬಹುದು',
    'dash.availOff': '❌ ಇಂದು ಲಭ್ಯವಿಲ್ಲ',
    'dash.toggleLabel': 'ಇಂದು ಕೆಲಸಕ್ಕೆ ತಯಾರಿದ್ದೇನೆ',
    'dash.toggleSub': 'ಆನ್ ಮಾಡಿದರೆ ನಿಮ್ಮ ಹೆಸರು ಪಟ್ಟಿಯಲ್ಲಿ ತೋರಿಸುತ್ತದೆ',
    'dash.availNote': 'ಈ ಟಾಗಲ್ ಮಾಡಿದ ತಕ್ಷಣ ಎಲ್ಲರಿಗೂ ನಿಮ್ಮ ಸ್ಥಿತಿ ತಿಳಿಯುತ್ತದೆ',
    'dash.phoneLabel': 'ಫೋನ್:', 'dash.viewList': '🏠 ಕೆಲಸಗಾರರ ಪಟ್ಟಿ ನೋಡಿ',
    'dash.onMsg': '✅ ನೀವು ಈಗ ಲಭ್ಯ ಎಂದು ತೋರಿಸಲಾಗಿದೆ!',
    'dash.offMsg': '❌ ಇಂದು ಲಭ್ಯವಿಲ್ಲ ಎಂದು ದಾಖಲಾಗಿದೆ.',
    'dash.netErr': 'ನೆಟ್‌ವರ್ಕ್ ದೋಷ', 'dash.serverErr': 'ಸರ್ವರ್ ಸಂಪರ್ಕ ವಿಫಲ',
  },
  en: {
    'nav.register': '+ Register', 'nav.myAccount': 'My Account',
    'nav.back': '← Back', 'nav.logout': 'Log Out', 'nav.lang': 'ಕನ್ನಡ',
    'bnav.home': 'Home', 'bnav.register': 'Register', 'bnav.account': 'My Account',
    'hero.title': 'Nearby Workers',
    'hero.sub': 'Workers available today in your area',
    'live.loading': 'Loading...',
    'f.all': '🔍 All', 'f.cleaning': '🧹 Cleaning', 'f.gardening': '🌱 Gardening',
    'f.cooking': '🍳 Cooking', 'f.security': '🛡️ Security', 'f.plumbing': '🔧 Plumbing',
    'card.avail': '✅ Available Today', 'card.unavail': '❌ Unavailable',
    'card.call': '📞 Call Now', 'card.perday': '/day',
    'card.noWorkers': 'No workers registered in this category.',
    'card.error': 'Server connection failed. Please try again.',
    'card.thanks': 'Thank you! Rating saved 👍',
    'status.avail': 'available', 'status.unavail': 'unavailable',
    'skill.cleaning': 'Cleaning', 'skill.gardening': 'Gardening',
    'skill.cooking': 'Cooking', 'skill.security': 'Security',
    'skill.plumbing': 'Plumbing', 'skill.other': 'Other',
    'reg.title': '➕ New Registration',
    'reg.subtitle': 'Fill in your details — Get more work!',
    'reg.name': 'Full Name *', 'reg.namePh': 'Your full name',
    'reg.phone': 'Mobile Number *', 'reg.phonePh': '10-digit mobile number',
    'reg.skill': 'Skill / Type of Work *', 'reg.skillPh': 'Choose your skill',
    'reg.area': 'Area / Street *', 'reg.areaPh': 'E.g: Gandhi Nagar, 5th Main Road',
    'reg.rate': 'Daily Rate (₹) *', 'reg.ratePh': 'E.g: 400',
    'reg.pin': '4-digit PIN *', 'reg.pinPh': 'Choose your own PIN',
    'reg.pinHint': '⚠️ Do not share this PIN. It is your login password.',
    'reg.submit': '✅ Register Now', 'reg.submitting': '⏳ Registering...',
    'reg.successTitle': 'Registration Successful!',
    'reg.successMsg': 'Your account is created. Now toggle your availability.',
    'reg.goDash': '👤 Open My Dashboard',
    'reg.alreadyReg': 'Already registered? Login →',
    'sk.cleaning': '🧹 Cleaning', 'sk.gardening': '🌱 Gardening',
    'sk.cooking': '🍳 Cooking', 'sk.security': '🛡️ Security',
    'sk.plumbing': '🔧 Plumbing', 'sk.other': '👷 Other',
    'dash.loginTitle': '🔐 Login',
    'dash.loginSub': 'Enter your mobile number and PIN',
    'dash.phoneLbl': 'Mobile Number', 'dash.phonePh': '10-digit number',
    'dash.pinLbl': 'PIN (4 digits)', 'dash.pinPh': 'Your registration PIN',
    'dash.loginBtn': 'Login →', 'dash.loggingIn': '⏳ Logging in...',
    'dash.newReg': 'New Registration ➕',
    'dash.rateLabel': 'Daily Rate', 'dash.thumbsLabel': 'Thumbs Up 👍', 'dash.areaLabel': 'Area',
    'dash.availOn': '✅ Available Today — Employers can see you',
    'dash.availOff': '❌ Not Available Today',
    'dash.toggleLabel': 'I am ready for work today',
    'dash.toggleSub': 'Turn ON to appear in the worker list',
    'dash.availNote': 'Toggling this updates your status for everyone instantly',
    'dash.phoneLabel': 'Phone:', 'dash.viewList': '🏠 View Worker List',
    'dash.onMsg': '✅ You are now shown as Available!',
    'dash.offMsg': '❌ You are marked as Unavailable today.',
    'dash.netErr': 'Network error', 'dash.serverErr': 'Server connection failed',
  }
};

// ─── i18n Core ────────────────────────────────────────────────────────────────
let currentLang = localStorage.getItem('mk_lang') || 'kn';

function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS['kn'][key] || key;
}

function applyLanguage() {
  // Update all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  // Update placeholders
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  // Update the lang toggle button
  const btn = document.getElementById('lang-toggle-btn');
  if (btn) btn.textContent = '🌐 ' + t('nav.lang');
  // If page has a re-render function, call it
  if (typeof onLangChange === 'function') onLangChange();
}

function toggleLanguage() {
  currentLang = currentLang === 'kn' ? 'en' : 'kn';
  localStorage.setItem('mk_lang', currentLang);
  applyLanguage();
}

// Auto-apply on every page load
document.addEventListener('DOMContentLoaded', applyLanguage);
