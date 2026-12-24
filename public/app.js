const $ = selector => document.querySelector(selector);
const menu = $('#menu');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  $('#toggle').setAttribute('aria-expanded', open);
  $('#toggle').textContent = open ? '×' : '☰';
}
$('#toggle').onclick = () => toggleMenu(!menu.classList.contains('open'));
document.addEventListener('click', e => {
  if (!e.target.closest('#toggle')) toggleMenu(false);
});
const pages = [[2,'Spis treści'],[6,'Metoda 5K'],[16,'Zielone światło'],[28,'Karta pomyłki']];
const viewer = $('#viewer');
let current = 0;
function showPage(index) {
  current = (index + pages.length) % pages.length;
  const [number,title] = pages[current];
  $('#viewer img').src = 'img/' + number + '.png';
  $('#viewer img').alt = title;
  $('#viewer span').textContent = 'Strona ' + number + ' z 35';
  viewer.scrollTop = 0;
  viewer.scrollLeft = 0;
  $("#viewer img").classList.remove("zoom");
}
pages.forEach(([number,title],index) => {
  const button = document.createElement('button');
  button.innerHTML = '<img loading="lazy" alt="" src="img/' + number + '.png">' + title + ' ↗';
  button.onclick = () => { showPage(index); viewer.showModal(); };
  $('.pages').append(button);
});
$('#prev').onclick = () => showPage(current - 1);
$('#next').onclick = () => showPage(current + 1);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
  if (!viewer.open) return;
  if (e.key === 'ArrowLeft') showPage(current - 1);
  if (e.key === 'ArrowRight') showPage(current + 1);
});
document.querySelectorAll('.close').forEach(button => button.onclick = () => button.closest('dialog').close());

function secure(link) {
  try { return new URL(link).protocol === 'https:'; } catch { return false; }
}
const priced = Number.isFinite(oferta.cenaPLN) && oferta.cenaPLN > 0;
const ready = priced && oferta.sprzedawca && oferta.kontakt && oferta.dostawa &&
  [oferta.koszyk, oferta.regulamin, oferta.prywatnosc, oferta.prawaKonsumenta].every(secure);
$('#price').textContent = priced ? oferta.cenaPLN.toLocaleString('pl-PL',{style:'currency',currency:'PLN'}) : 'Cena w zł · do uzupełnienia';
document.querySelectorAll('.delivery').forEach(el => {
  el.textContent = ready ? oferta.dostawa : 'Wersja demonstracyjna. Sprzedaż jest wyłączona. Sposób dostarczenia PDF po płatności wymaga potwierdzenia.';
});
document.querySelectorAll('#buy, a[href="#oferta"]').forEach(button => {
  if (ready) button.onclick = e => { e.preventDefault(); location.assign(oferta.koszyk); };
});
if (!ready) $('#buy').onclick = () => $('#demo').showModal();
for (const [key,label] of Object.entries({sprzedawca:'Sprzedawca',kontakt:'Kontakt',regulamin:'Regulamin sklepu',prywatnosc:'Polityka prywatności',prawaKonsumenta:'Prawa konsumenta'})) {
  const value = oferta[key];
  const plain = ['sprzedawca','kontakt'].includes(key);
  const link = !plain && secure(value);
  const item = document.createElement(link ? 'a' : 'span');
  if (link) item.href = value;
  item.textContent = link ? label : label + ' · ' + (plain && value || 'do uzupełnienia');
  $('#legal').append(item);
}
const sheet = $('#viewer img');
sheet.onclick = () => sheet.classList.toggle('zoom');
sheet.onkeydown = e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    sheet.click();
  }
};
