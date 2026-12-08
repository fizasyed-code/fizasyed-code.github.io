'use strict';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const authorText = (s) => esc(s).replaceAll('Syeda Fiza Rubab', '<strong>Syeda Fiza Rubab</strong>');
const external = (url, label, cls='text-link') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const themeButton = $('#theme-toggle');
const themeMedia = matchMedia('(prefers-color-scheme: dark)');
const storedTheme = () => {
  try { const saved = localStorage.getItem('sfr-theme'); if (saved === 'light' || saved === 'dark') return saved; } catch (_) {}
  try { return document.cookie.match(/(?:^|;\s*)sfr-theme=(light|dark)(?:;|$)/)?.[1] || null; } catch (_) { return null; }
};
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const action = dark ? 'Switch to light mode' : 'Switch to dark mode';
  themeButton.setAttribute('aria-label', action);
  themeButton.title = action;
  $('#theme-icon').textContent = dark ? '☀' : '☾';
  $('#theme-label').textContent = dark ? 'Light' : 'Dark';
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
async function init() {
  const response = await fetch(`content.json?refresh=${Date.now()}`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Unable to load portfolio content');
  const data = await response.json();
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
  $('#updated-label').textContent = 'Updated ' + data.updated;
  if (data.news?.length) {
    const latest = data.news[0];
    $('#latest-achievement').innerHTML = `<div class="latest-achievement-top"><span>LATEST ACHIEVEMENT</span><span>${esc(latest.date)}</span></div><h2>${esc(latest.title || 'Recent research news')}</h2><p>${esc(latest.text)}</p>${latest.url ? external(latest.url, latest.linkLabel || 'View details') : ''}`;
    $('#latest-achievement').hidden = false;
  }
  const earlierNews = data.news.slice(1);
  $('.news-section').hidden = earlierNews.length === 0;
  $('#news-list').innerHTML = earlierNews.map(n => `<article class="news-item"><time>${esc(n.date)}</time><p>${n.title ? `<strong>${esc(n.title)}.</strong> ` : ''}${esc(n.text)}</p></article>`).join('');
  $('#research-grid').innerHTML = data.research.map(r => `<article class="research-card" id="${esc(r.id)}"><div class="research-image"><img src="${esc(r.image)}" alt="${esc(r.alt)}" loading="lazy" width="600" height="360"></div><div class="card-content"><span class="topic">${esc(r.topic)}</span><h3>${esc(r.name)}</h3><p class="venue-small">${esc(r.venue)}</p><p class="card-description">${esc(r.description)}</p><p class="contribution">${esc(r.contribution)}</p>${external(r.url,'Read the paper')}</div></article>`).join('');
  const posterPaper = data.publications.find(p => p.poster && p.posterImage);
  $('#poster-feature').innerHTML = posterPaper ? `<article class="poster-feature"><a class="poster-preview" href="${esc(posterPaper.poster)}" target="_blank" rel="noopener noreferrer" aria-label="Open AAAI 2027 poster PDF"><img src="${esc(posterPaper.posterImage)}" alt="Preview of the AAAI 2027 poster on strong baselines and augmentation leakage" loading="lazy" width="630" height="891"></a><div class="poster-feature-copy"><p class="eyebrow">FEATURED POSTER · AAAI 2027</p><h3>${esc(posterPaper.title)}</h3><p>Our accepted paper audits the Diverse Weather benchmark using a strong multi-seed baseline, a matched augmentation control, and weather-specific failure analysis.</p><p class="poster-status">Accepted, Main Technical Track · Paper forthcoming</p>${external(posterPaper.poster,'View poster (PDF)','button primary')}</div></article>` : '';
  const renderPubs = (filter) => {
    const selected = data.publications.filter(p => filter === 'All' || p.topic === filter);
    $('#publication-list').innerHTML = selected.map(p => `<article class="publication"><span class="pub-year">${esc(p.year)}</span><div><h3>${esc(p.title)}</h3><p class="authors">${authorText(p.authors)}</p><p class="pub-venue">${esc(p.venue)}</p><p class="pub-note">${p.status === 'Accepted' ? '<span class="badge">Accepted</span>' : ''}<span>${esc(p.note)}</span></p></div><div class="pub-action">${p.url ? external(p.url,'Paper') : '<span>Paper forthcoming</span>'}${p.poster ? external(p.poster,'Poster PDF') : ''}</div></article>`).join('');
    $('#publication-count').textContent = `${selected.length} publications shown. Filter: ${filter}.`;
  };
  renderPubs('All');
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(b === button))); renderPubs(button.dataset.filter);}));
  $('#project-grid').innerHTML = data.projects.map(p => `<article class="project-card"><h3>${esc(p.name)}</h3><p class="project-label">${esc(p.label)}</p><p>${esc(p.description)}</p><p class="project-context">${esc(p.context)}</p><div class="project-bottom"><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${external(p.url,p.linkLabel || 'Project page')}</div></article>`).join('');
  $('#experience-list').innerHTML = data.experience.map(e => `<article class="experience"><time>${esc(e.period)}</time><h3>${esc(e.title)}</h3><p class="place">${esc(e.place)}</p><p class="detail">${esc(e.detail)}</p></article>`).join('');
  $('#awards-list').innerHTML = data.awards.map(a => `<article class="award"><time>${esc(a.year)}</time><div><h4>${esc(a.name)}</h4><p>${esc(a.organization)}</p></div></article>`).join('');
}
init().catch(() => { $('#intro').textContent = 'Computer vision researcher at Yeungnam University. Dissertation successfully defended; Ph.D. completion expected February 2027.'; $('#news-list').innerHTML = '<p class="load-error">The research lists could not load. Please refresh, or download the CV above.</p>'; });
