const byId = id => document.getElementById(id);
const book = byId('book');
const rail = byId('index');
const query = byId('query');
const menu = byId('menu');
const zoom = byId('zoom');
const count = sheets.length;
let current = -1;

function traces(id, records = allRoutes.filter(([, ids]) => ids.split(' ').includes(id))) {
  if (!records.length) return '';
  return `<details class="traces screen"${matchMedia('(max-width: 760px)').matches ? ' open' : ''}>
    <summary>Route list (${records.length})</summary>
    <dl>${records.map(([route, , path, protection, check]) => {
      const branch = branches.find(b => b.tag === route);
      return `<div><dt>${ref(cablePage(route), route)} ${escapeText(branch?.name ?? path)}</dt>
        <dd>${branch ? `${escapeText(path)}. ` : ''}${escapeText(protection)}. ${escapeText(check)}.</dd></div>`;
    }).join('')}</dl></details>`;
}

function sheetMarkup(s, i) {
  return `<article class="sheet" id="${s.id}" data-sheet="${s.id}" aria-labelledby="title-${s.id}">
    <header class="title-block">
      <b class="sheet-id">${s.id}</b>
      <h1 id="title-${s.id}">${s.name}</h1>
      <span class="draft">Draft – not for installation</span>
      <p>${s.intro}</p>
    </header>
    <div class="content">${s.body()}</div>
    <footer><strong>Knobben Starke</strong><span>12 V DC · Proposed rewire</span><span>Rev ${revision}</span>
      <b>${s.id} &nbsp; ${String(i + 1).padStart(2, '0')} / ${count}</b></footer>
    ${s.id === 'G3' ? '<div class="screen" id="trace-routes"></div>' : traces(s.id)}
  </article>`;
}

byId('linework').textContent = drawingStyles;
book.innerHTML = sheets.map(sheetMarkup).join('');
enableOverview();
const pages = [...book.children];
const keywords = pages.map((page, i) => {
  const sheet = sheets[i];
  const loads = branches.filter(b => b.sheet === sheet.id || cablePage(b.tag) === sheet.id ||
    page.querySelector('.loads')?.textContent.includes(b.tag));
  const aliases = loads.map(b => `${b.name} ${b.symbol === 'pair' ? b.load + 'B' : ''}`);
  return [sheet.id, sheet.name, sheet.group, sheet.intro, page.querySelector('.content').textContent, ...aliases].join(' ').toLowerCase();
});
byId('print-all').textContent = `Print all ${count}`;

function filterIndex() {
  const term = query.value.trim().toLowerCase();
  const results = sheets.filter((_, i) => keywords[i].includes(term));
  if (term) {
    const rank = s => s.id.toLowerCase() === term ? 0 :
      s.name.toLowerCase().includes(term) ? 1 : s.draw || partsOn(s.id).length ? 2 : 3;
    results.sort((a, b) => rank(a) - rank(b));
  }
  byId('matches').textContent = !term ? '' : results.length ?
    `${results.length} matching ${results.length === 1 ? 'sheet' : 'sheets'}` : 'No matches. Try a shorter name or tag.';
  byId('links').innerHTML = results.map((s, i) => {
    const heading = !term && s.group !== results[i - 1]?.group ? `<h2>${s.group}</h2>` : '';
    return `${heading}<a href="#${s.id}"${s === sheets[current] ? ' aria-current="page"' : ''}>
      ${tag(s.id)} <span>${s.name}</span></a>`;
  }).join('');
  byId('links').scrollTop = 0;
}

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  rail.classList.toggle('expanded', open);
  if (open) {
    window.scrollTo(0, 0);
    revealLink();
  }
}

function revealLink() {
  const list = byId('links');
  const link = list.querySelector('[aria-current]');
  if (!link) return;
  if (link.offsetTop < list.scrollTop || link.offsetTop + link.offsetHeight > list.scrollTop + list.clientHeight) {
    list.scrollTop = link.offsetTop - list.clientHeight / 3;
  }
}

function scaleDrawing(enlarge) {
  const plot = pages[current].querySelector('.plot');
  zoom.hidden = !plot;
  zoom.setAttribute('aria-pressed', String(enlarge));
  zoom.querySelector('span').textContent = enlarge ? 'Fit drawing' : 'Enlarge drawing';
  if (plot) {
    plot.classList.toggle('enlarged', enlarge);
    plot.scrollLeft = 0;
    if (enlarge && sheets[current].id === 'G3') centreMapItem();
  }
}

function showSheet() {
  const id = location.hash.slice(1) || 'G1';
  if (id === 'book' && current !== -1) return;
  const index = sheets.findIndex(s => s.id === id);
  byId('problem').textContent = index < 0 && id !== 'book' ? 'Unknown sheet. Showing the whole-boat plan.' : '';
  const fromMap = sheets[current]?.id === 'G3';
  if (current !== -1) pages[current].classList.remove('active');
  current = Math.max(0, index);
  const sheet = sheets[current];
  const previous = sheets[current - 1];
  const next = sheets[current + 1];
  document.title = `${sheet.id} · ${sheet.name} | Knobben Starke`;
  setMenu(false);
  pages[current].classList.add('active');
  byId('to-overview').hidden = sheet.id === 'G3' || (!fromMap && !byId('trace-item').value);
  if (fromMap && sheet.id !== 'G3') byId('to-overview').focus({ preventScroll: true });
  byId('prev').disabled = !previous;
  byId('next').disabled = !next;
  byId('position').textContent = `${current + 1} / ${count}`;
  byId('turn').innerHTML =
    (previous ? ref(previous.id, `← ${previous.id}  ${previous.name}`) : '<span></span>') +
    (next ? ref(next.id, `${next.id}  ${next.name} →`) : ref('G1', 'Whole-boat plan ↑'));
  scaleDrawing(false);
  rail.querySelector('[aria-current]')?.removeAttribute('aria-current');
  rail.querySelector(`a[href="#${sheet.id}"]`)?.setAttribute('aria-current', 'page');
  revealLink();
  window.scrollTo(0, 0);
}

menu.addEventListener('click', () => setMenu(!rail.classList.contains('expanded')));
query.addEventListener('input', filterIndex);
query.addEventListener('keydown', event => {
  if (event.key === 'Enter') rail.querySelector('a')?.click();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && rail.classList.contains('expanded') && !query.value) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link && link.getAttribute('href') === `#${sheets[current].id}`) showSheet();
});
byId('prev').onclick = () => { location.hash = sheets[current - 1].id; };
byId('next').onclick = () => { location.hash = sheets[current + 1].id; };
zoom.onclick = () => scaleDrawing(zoom.getAttribute('aria-pressed') !== 'true');
byId('print-one').onclick = () => {
  document.body.classList.remove('full-set');
  window.print();
};
byId('print-all').onclick = () => {
  document.body.classList.add('full-set');
  window.print();
};
window.addEventListener('afterprint', () => document.body.classList.remove('full-set'));
window.addEventListener('hashchange', showSheet);
filterIndex();
showSheet();
