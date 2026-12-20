const SITE_CODE = 'samadscholarcv';
const $ = id => document.getElementById(id);
const base = 'https://' + SITE_CODE + '.goatcounter.com';
let enabled = false;
let sentVisit = false;
let sentReview = false;
let refreshTimer = null;
const pending = new Set();

function count(path, event = false) {
  if (!enabled) return;
  const url = new URL(base + '/count');
  url.search = new URLSearchParams({
    p: path,
    t: event ? 'CV review session' : "Samad's Scholar CV",
    e: event ? 'true' : 'false',
    r: ''
  });
  const img = new Image();
  pending.add(img);
  img.referrerPolicy = 'no-referrer';
  img.onload = img.onerror = () => pending.delete(img);
  img.src = url.href;
}

function show(path, id) {
  if (!enabled) return;
  const el = $(id);
  if (!el) return;
  const img = new Image();
  img.alt = 'Counter unavailable';
  img.referrerPolicy = 'no-referrer';
  img.src = base + '/counter/' + encodeURIComponent(path) + '.svg';
  img.onerror = () => {
    if (enabled && el.contains(img)) {
      el.textContent = 'Temporarily unavailable';
    }
  };
  el.replaceChildren(img);
}

function refresh() {
  if (!enabled) return;
  show('/scholar-cv', 'visitCount');
  show('cv-review', 'reviewCount');
}

function start() {
  enabled = true;
  try {
    localStorage.setItem('scholar-stats', 'yes');
  } catch {}
  $('statsStatus').textContent =
    'Statistics enabled. Public counts may be delayed.';
  $('statsCounters').hidden = false;
  if (!sentVisit) {
    sentVisit = true;
    count('/scholar-cv');
  }
  refresh();
  clearInterval(refreshTimer);
  refreshTimer = setInterval(refresh, 60000);
}

$('statsAllow').onclick = start;

$('statsOff').onclick = () => {
  enabled = false;
  clearInterval(refreshTimer);
  try {
    localStorage.removeItem('scholar-stats');
  } catch {}
  $('visitCount').replaceChildren();
  $('reviewCount').replaceChildren();
  $('statsCounters').hidden = true;
  $('statsStatus').textContent = 'Statistics disabled.';
};

document.addEventListener('scholar-review-complete', () => {
  if (enabled && !sentReview) {
    sentReview = true;
    count('cv-review', true);
    setTimeout(refresh, 3000);
  }
});

try {
  if (localStorage.getItem('scholar-stats') === 'yes') {
    start();
  }
} catch {}