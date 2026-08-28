/* Gera docs/previa/previa-studdo.html: uma captura autocontida da landing, da
   página /ui e do painel de tokens, para publicar como Artifact.

   O conteúdo vem do HTML que o dev server realmente renderiza — não é uma
   transcrição à mão, então não tem como divergir do produto. O CSS compilado
   entra inline e todo asset vira data URI, inclusive a folha de sprite do Tud,
   que é referenciada de dentro do CSS e não do HTML.

   Uso: com o dev server de pé, `node docs/previa/build.js`. */
const fs = require('fs');
const path = require('path');
const http = require('http');

const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(__dirname, 'previa-studdo.html');
const ORIGIN = process.env.PREVIA_ORIGIN || 'http://localhost:3001';

const get = (url) => new Promise((resolve, reject) => {
  http.get(url, (res) => {
    if (res.statusCode !== 200) return reject(new Error(url + ' -> ' + res.statusCode));
    let body = '';
    res.setEncoding('utf8');
    res.on('data', (c) => { body += c; });
    res.on('end', () => resolve(body));
  }).on('error', reject);
});

const MIME = { '.webp':'image/webp', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml' };
const cache = new Map();
function dataUri(p) {
  if (cache.has(p)) return cache.get(p);
  const abs = path.join(ROOT, 'public', p.replace(/^\//, ''));
  if (!fs.existsSync(abs)) { console.error('  ASSET AUSENTE:', abs); return p; }
  const uri = `data:${MIME[path.extname(abs).toLowerCase()]};base64,${fs.readFileSync(abs).toString('base64')}`;
  cache.set(p, uri);
  return uri;
}

function bodyOf(html) {
  const m = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  return (m ? m[1] : html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<template[\s\S]*?<\/template>/gi, '')
    .replace(/<next-route-announcer[\s\S]*?<\/next-route-announcer>/gi, '')
    .replace(/<nextjs-portal[\s\S]*?<\/nextjs-portal>/gi, '')
    .trim();
}

function inlineImgs(s) {
  return s
    .replace(/\/_next\/image\?url=([^"'\s&]+)(?:&(?:amp;)?[^"'\s]*)?/g, (_m, e) => dataUri(decodeURIComponent(e)))
    .replace(/\ssrcset="[^"]*"/gi, '')
    .replace(/\ssizes="[^"]*"/gi, '')
    .replace(/(src|href)="(\/[^"]+\.(?:webp|png|jpe?g|svg))"/gi, (_m, a, p) => `${a}="${dataUri(p)}"`);
}

const TABS = [['landing', 'Landing'], ['componentes', 'Componentes'], ['tokens', 'Tokens']];

(async () => {
  const pageHtml = await get(ORIGIN + '/');
  const uiHtml = await get(ORIGIN + '/ui');
  const cssHref = pageHtml.match(/\/_next\/static\/chunks\/[^"]*\.css/);
  if (!cssHref) throw new Error('não achei o chunk de CSS na página');
  let css = await get(ORIGIN + cssHref[0]);

  // A fonte vira <link>: dentro de <style> o @import teria de ser a primeira
  // regra, e o reset do Artifact já ocupa esse lugar.
  css = css.replace(/@import\s+"https:\/\/fonts\.googleapis[^"]*";\s*/, '');
  css = css.replace(/url\((["']?)(\/[^)"']+\.(?:webp|png|jpe?g|svg))\1\)/gi, (_m, _q, p) => `url("${dataUri(p)}")`);

  const parts = {
    landing: inlineImgs(bodyOf(pageHtml)),
    componentes: inlineImgs(bodyOf(uiHtml)),
    tokens: fs.readFileSync(path.join(__dirname, 'tokens.part.html'), 'utf8'),
  };
  const shell = fs.readFileSync(path.join(__dirname, 'shell.css'), 'utf8');

  const html = `<title>Prévia Studdo</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;700;900;1000&display=swap">
<style>
${css}
</style>
<style>
${shell}
</style>

<div class="pv-rail">
  <a class="pv-brand" href="#topo">studd<span aria-hidden="true">o</span></a>
  <div class="pv-tabs" role="tablist" aria-label="Vistas da prévia">
${TABS.map(([id, label], i) => `    <button class="pv-tab" type="button" role="tab" id="tab-${id}" aria-controls="view-${id}" aria-selected="${i === 0}" data-view="${id}">${label}</button>`).join('\n')}
  </div>
  <p class="pv-note">Captura estática de ${ORIGIN.replace(/^https?:\/\//, '')}</p>
</div>

${TABS.map(([id], i) => `<div class="pv-view${id === 'componentes' ? ' pv-view--wide' : ''}" id="view-${id}" role="tabpanel" aria-labelledby="tab-${id}"${i === 0 ? '' : ' hidden'}>\n${parts[id]}\n</div>`).join('\n\n')}

<script>
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.pv-tab'));
  function show(id) {
    tabs.forEach(function (tab) {
      var on = tab.dataset.view === id;
      tab.setAttribute('aria-selected', String(on));
      document.getElementById('view-' + tab.dataset.view).hidden = !on;
    });
    window.scrollTo(0, 0);
  }
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { show(tab.dataset.view); });
    tab.addEventListener('keydown', function (event) {
      var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      var next = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
      next.focus();
      show(next.dataset.view);
    });
  });
})();
</script>
`;

  fs.writeFileSync(OUT, html);
  console.log('escrito', path.relative(ROOT, OUT), (html.length / 1024).toFixed(0) + 'KB,', cache.size, 'assets inline');
})().catch((e) => { console.error(e.message); process.exit(1); });
