'use strict';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const authorText = (s) => esc(s).replaceAll('Syeda Fiza Rubab', '<strong>Syeda Fiza Rubab</strong>');
const external = (url, label, cls='text-link') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const languageSelect = $('#language-select');
const supportedLanguages = ['en', 'ko', 'zh'];
let baseData;
let dictionary = {};
const L = (value) => dictionary[value] || value;
const localize = (value) => Array.isArray(value) ? value.map(localize) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item)])) : typeof value === 'string' ? L(value) : value;
const storedLanguage = () => { try { const value = localStorage.getItem('sfr-language'); return supportedLanguages.includes(value) ? value : 'en'; } catch (_) { return 'en'; } };
function translateStatic() {
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = L(element.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(element => { element.setAttribute('aria-label', L(element.dataset.i18nAria)); });
  document.querySelectorAll('[data-i18n-alt]').forEach(element => { element.alt = L(element.dataset.i18nAlt); });
}
const themeButton = $('#theme-toggle');
const themeMedia = matchMedia('(prefers-color-scheme: dark)');
const storedTheme = () => {
  try { const saved = localStorage.getItem('sfr-theme'); if (saved === 'light' || saved === 'dark') return saved; } catch (_) {}
  try { return document.cookie.match(/(?:^|;\s*)sfr-theme=(light|dark)(?:;|$)/)?.[1] || null; } catch (_) { return null; }
};
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const action = L(dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeButton.setAttribute('aria-label', action);
  themeButton.title = action;
  $('#theme-icon').textContent = dark ? '☀' : '☾';
  $('#theme-label').textContent = L(dark ? 'Light' : 'Dark');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#202734' : '#1d2d3d';
}
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('sfr-theme', next); } catch (_) {}
  try { document.cookie = `sfr-theme=${next}; Max-Age=31536000; Path=/; SameSite=Lax`; } catch (_) {}
  updateThemeButton();
});
themeMedia.addEventListener('change', e => {
  if (storedTheme() === 'light' || storedTheme() === 'dark') return;
  document.documentElement.dataset.theme = e.matches ? 'dark' : 'light';
  updateThemeButton();
});
updateThemeButton();
$('.patch-grid').innerHTML = '<span></span>'.repeat(32);
if (new URLSearchParams(location.search).get('edit') === '1') $('#photo-editor').hidden = false;
const profilePhoto = $('#profile-photo');
profilePhoto.addEventListener('load', () => { profilePhoto.hidden = false; $('#research-mark').classList.add('has-photo'); });
profilePhoto.addEventListener('error', () => { profilePhoto.hidden = true; $('#research-mark').classList.remove('has-photo'); });
profilePhoto.src = 'https://fizasyed-code.github.io/assets/profile-photo.jpg';
$('.menu-toggle').addEventListener('click', () => { const state = $('.menu-toggle').getAttribute('aria-expanded') !== 'true'; $('.menu-toggle').setAttribute('aria-expanded', String(state)); $('#nav').classList.toggle('open', state); });
$('#nav').addEventListener('click', e => { if(e.target.closest('a')) { $('.menu-toggle').setAttribute('aria-expanded','false'); $('#nav').classList.remove('open'); }});
function render(data) {
  $('#intro').textContent = data.intro;
  $('#affiliation').textContent = data.affiliation;
  $('#degree-status').textContent = data.status;
  $('#degree').textContent = data.degree;
  $('#availability').textContent = data.availability;
  $('#contact-availability').textContent = data.availability;
  $('#scholar-link').href = data.scholar;
  $('#researchgate-link').href = data.researchgate;
  $('#email-link').href = $('#contact-email').href = 'mailto:' + data.email;
  $('#contact-email').textContent = data.email;
  $('#updated-label').textContent = L('Updated') + ' ' + data.updated;
  if (data.news?.length) {
    const latest = data.news[0];
    $('#latest-achievement').innerHTML = `<div class="latest-achievement-top"><span>${esc(L('LATEST ACHIEVEMENT'))}</span><span>${esc(latest.date)}</span></div><h2>${esc(latest.title || L('Recent research news'))}</h2><p>${esc(latest.text)}</p>${latest.url ? external(latest.url, latest.linkLabel || L('View details')) : ''}`;
    $('#latest-achievement').hidden = false;
  }
  const earlierNews = data.news.slice(1);
  $('.news-section').hidden = earlierNews.length === 0;
  $('#news-list').innerHTML = earlierNews.map(n => `<article class="news-item"><time>${esc(n.date)}</time><p>${n.title ? `<strong>${esc(n.title)}.</strong> ` : ''}${esc(n.text)}</p></article>`).join('');
  $('#research-grid').innerHTML = data.research.map(r => `<article class="research-card" id="${esc(r.id)}"><div class="research-image"><img src="${esc(r.image)}" alt="${esc(r.alt)}" loading="lazy" width="600" height="360"></div><div class="card-content"><span class="topic">${esc(r.topic)}</span><h3>${esc(r.name)}</h3><p class="venue-small">${esc(r.venue)}</p><p class="card-description">${esc(r.description)}</p><p class="contribution"><strong>${esc(L('Research contribution'))}</strong> ${esc(r.contribution)}</p>${external(r.url,L('Read the paper'))}</div></article>`).join('');
  const posterPaper = data.publications.find(p => p.poster && p.posterImage);
  $('#poster-feature').innerHTML = posterPaper ? `<article class="poster-feature"><a class="poster-preview" href="${esc(posterPaper.poster)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(L('Open AAAI 2027 poster PDF'))}"><img src="${esc(posterPaper.posterImage)}" alt="${esc(L('Preview of the AAAI 2027 poster on strong baselines and augmentation leakage'))}" loading="lazy" width="630" height="891"></a><div class="poster-feature-copy"><p class="eyebrow">${esc(L('FEATURED POSTER · AAAI 2027'))}</p><h3>${esc(posterPaper.title)}</h3><p>${esc(L('Our accepted paper audits the Diverse Weather benchmark using a strong multi-seed baseline, a matched augmentation control, and weather-specific failure analysis.'))}</p><p class="poster-status">${esc(L('Accepted, Main Technical Track · Paper forthcoming'))}</p>${external(posterPaper.poster,L('View poster (PDF)'),'button primary')}</div></article>` : '';
  const renderPubs = (filter) => {
    const selected = data.publications.filter(p => filter === 'All' || p.topic === L(filter));
    $('#publication-list').innerHTML = selected.map(p => `<article class="publication"><span class="pub-year">${esc(p.year)}</span><div class="pub-details"><div class="pub-heading"><span class="pub-venue">${esc(p.venue)}</span>${p.status === L('Accepted') ? `<span class="badge">${esc(L('Accepted'))}</span>` : ''}</div><h3>${p.url ? external(p.url,p.title,'pub-title-link') : esc(p.title)}</h3><p class="authors">${authorText(p.authors)}</p><p class="pub-note"><strong>${esc(L('Research role'))}</strong> ${esc(p.note)}</p><div class="pub-action">${p.url ? external(p.url,L('Paper'),'pub-link') : `<span>${esc(L('Paper forthcoming'))}</span>`}${p.poster ? external(p.poster,L('Poster PDF'),'pub-link') : ''}</div></div></article>`).join('');
    $('#publication-count').textContent = document.documentElement.lang === 'ko' ? `${selected.length}편의 논문 표시. 필터: ${L(filter)}.` : document.documentElement.lang === 'zh-CN' ? `显示 ${selected.length} 篇论文。筛选：${L(filter)}。` : `${selected.length} publications shown. Filter: ${filter}.`;
  };
  const activeFilter = document.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter || 'All';
  renderPubs(activeFilter);
  document.querySelectorAll('[data-filter]').forEach(button => {button.onclick = () => {document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(b === button))); renderPubs(button.dataset.filter);};});
  $('#project-grid').innerHTML = data.projects.map(p => `<article class="project-card"><h3>${esc(p.name)}</h3><p class="project-label">${esc(p.label)}</p><p>${esc(p.description)}</p><p class="project-role"><strong>${esc(L('Project role'))}</strong> ${esc(p.role)}</p><p class="project-context">${esc(p.context)}</p><div class="project-bottom"><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${external(p.url,p.linkLabel || L('Project page'))}</div></article>`).join('');
  $('#experience-list').innerHTML = data.experience.map(e => `<article class="experience"><time>${esc(e.period)}</time><h3>${esc(e.title)}</h3><p class="place">${esc(e.place)}</p><p class="detail">${esc(e.detail)}</p></article>`).join('');
  $('#awards-list').innerHTML = data.awards.map(a => `<article class="award"><time>${esc(a.year)}</time><div><h4>${esc(a.name)}</h4><p>${esc(a.organization)}</p></div></article>`).join('');
}
async function setLanguage(language) {
  if (!supportedLanguages.includes(language)) language = 'en';
  if (language === 'en') dictionary = {};
  else {
    const response = await fetch(`i18n/${language}.json`, { cache: 'no-store' });
    if (!response.ok) throw new Error('Unable to load language');
    dictionary = await response.json();
  }
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
  languageSelect.value = language;
  translateStatic();
  updateThemeButton();
  render(localize(baseData));
  try { localStorage.setItem('sfr-language', language); } catch (_) {}
}
languageSelect.addEventListener('change', () => setLanguage(languageSelect.value).catch(() => { languageSelect.value = document.documentElement.lang.startsWith('zh') ? 'zh' : document.documentElement.lang; }));
async function init() {
  const response = await fetch(`content.json?refresh=${Date.now()}`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Unable to load portfolio content');
  baseData = await response.json();
  try { await setLanguage(storedLanguage()); } catch (_) { await setLanguage('en'); }
}
init().catch(() => { $('#intro').textContent = L('Computer vision researcher at Yeungnam University. Dissertation successfully defended; Ph.D. completion expected February 2027.'); $('#news-list').innerHTML = `<p class="load-error">${esc(L('The research lists could not load. Please refresh, or download the CV above.'))}</p>`; });
