'use strict';
const desktop = document.getElementById('desktop');
const before = document.getElementById('before');
const after = document.getElementById('after');
const status = document.getElementById('demo-status');
function showOrganized(organized) {
  desktop.classList.toggle('organized', organized);
  before.setAttribute('aria-pressed', String(!organized));
  after.setAttribute('aria-pressed', String(organized));
  status.textContent = organized ? '整理後：自分で並べたアイコンを、用途ごとの枠で区切ったイメージです' : '整理前：アイコンがデスクトップに点在しています';
}
before.addEventListener('click', () => showOrganized(false));
after.addEventListener('click', () => showOrganized(true));
document.querySelectorAll('[data-palette]').forEach(button => {
  button.addEventListener('click', () => {
    desktop.dataset.theme = button.dataset.palette;
    document.querySelectorAll('[data-palette]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    showOrganized(true);
    status.textContent = `${button.textContent.trim()}の配色イメージを表示中`;
  });
});
document.getElementById('board').addEventListener('change', event => {
  desktop.classList.toggle('board', event.target.checked);
  showOrganized(true);
  status.textContent = event.target.checked ? '半透明ボード：枠の内側を薄い色で塗ったイメージです' : '枠線のみ：背景を塗らず、線で区切ったイメージです';
});
// Keep all content visible if JavaScript or IntersectionObserver is unavailable.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.documentElement.classList.add('js-motion');
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
document.querySelectorAll('.buy').forEach(link => {
  const url = new URL(link.href);
  url.searchParams.set('utm_source', 'trial-site');
  url.searchParams.set('utm_medium', 'referral');
  url.searchParams.set('utm_campaign', 'icongrid-lp');
  url.searchParams.set('utm_content', link.dataset.position);
  link.href = url.href;
});
