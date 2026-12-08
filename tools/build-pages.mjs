// 검색엔진용 카드 페이지(cards/*.html)와 sitemap.xml을 만들어요.
// 사용법: node tools/build-pages.mjs  (data/cards.json을 고친 뒤 실행)
import fs from 'fs';
const root = new URL('../', import.meta.url);
const R = p => JSON.parse(fs.readFileSync(new URL(p, root)));
const cards = R('data/cards.json'), site = R('site.json');
const BASE = (site.url || 'https://vnfleaf.github.io/moontarot/').replace(/\/?$/, '/');
const NAME = site.name || '리프타로';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const SN = { wands: '완드 · 불 · 열정과 행동', cups: '컵 · 물 · 감정과 관계', swords: '소드 · 바람 · 생각과 갈등', pentacles: '펜타클 · 땅 · 돈과 현실' };
const YN = { yes: '예', no: '아니오', maybe: '글쎄요' };
const CSS = `:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#1a1220;color:#f1e8d8;font:16px/1.7 "Gowun Dodum",system-ui,sans-serif;word-break:keep-all}
a{color:#d8b35c}.w{max-width:820px;margin:0 auto;padding:24px 18px 48px}h1,h2{font-family:"Gowun Batang",serif;line-height:1.25}h1{font-size:clamp(28px,5vw,40px);margin:14px 0 4px}
.en{color:#b6a8ba;margin:0 0 14px}.kw span{display:inline-block;border:1px solid #3d2f48;border-radius:999px;padding:2px 10px;margin:2px;font-size:14px}
.g{clear:both;display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0}.g div{background:#241a2c;border:1.5px solid #3d2f48;border-radius:16px;padding:14px 16px}
.g h2{font-size:18px;color:#d8b35c;margin:0 0 6px}.g p{margin:4px 0}.g b{color:#e9a2ae;font-weight:400}
.cta{display:inline-block;background:#d8b35c;color:#1a1220;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:12px;margin:8px 8px 0 0}
.nav{display:flex;justify-content:space-between;gap:10px;margin-top:22px}footer{color:#b6a8ba;font-size:14px;margin-top:30px;border-top:1px solid #3d2f48;padding-top:16px}
@media(max-width:600px){.g{grid-template-columns:1fr}}`;
const head = (title, desc, url) => `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="${esc(NAME)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${BASE}img/og-image.png"><meta property="og:locale" content="ko_KR">
<link rel="icon" href="../img/favicon.svg" type="image/svg+xml"><link href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@700&family=Gowun+Dodum&display=swap" rel="stylesheet"><!-- Google Analytics (GA4) --><script async src="https://www.googletagmanager.com/gtag/js?id=G-3HVF644QE7"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-3HVF644QE7');</script><style>${CSS}</style></head><body><div class="w">`;
const foot = `<footer>${esc(NAME)}의 풀이는 재미로 즐기는 놀이예요. 중요한 결정은 카드보다 당신의 마음과 주변 사람들의 조언을 믿어 주세요.</footer></div></body></html>`;
fs.mkdirSync(new URL('cards/', root), { recursive: true });
cards.forEach((c, i) => {
  const prev = cards[(i + 77) % 78], next = cards[(i + 1) % 78], url = `${BASE}cards/${c.id}.html`;
  const title = `${c.name} 타로 카드 의미 · 정방향 역방향 연애 재물 | ${NAME}`;
  const desc = `${c.name}(${c.en}) 카드 의미. 정방향: ${c.kw_up.join(', ')}. 역방향: ${c.kw_rev.join(', ')}. 연애, 재물, 직장, 학업 풀이와 조언.`;
  const box = (h, u, r) => `<div><h2>${h}</h2><p><b>정방향</b> ${esc(u)}</p><p><b>역방향</b> ${esc(r)}</p></div>`;
  const html = head(title, desc, url) + `<p><a href="../">← ${esc(NAME)}</a> · <a href="./">카드 사전</a></p>
<img src="../img/cards/${c.id}.webp" alt="${esc(c.name)} 타로 카드 (${esc(c.en)})" width="160" height="268" style="float:right;margin:0 0 12px 16px;border-radius:10px;border:2px solid #d8b35c;max-width:38%;height:auto"><h1>${esc(c.name)} 카드 의미</h1><p class="en">${esc(c.en)} · ${c.arcana === 'major' ? '메이저 아르카나 ' + c.no + '번' : esc(SN[c.suit])}</p>
<p class="kw"><b style="color:#d8b35c">정방향 키워드</b> ${c.kw_up.map(k => `<span>${esc(k)}</span>`).join('')}</p><p class="kw"><b style="color:#e9a2ae">역방향 키워드</b> ${c.kw_rev.map(k => `<span>${esc(k)}</span>`).join('')}</p>
<div class="g">${box('전체 운', c.up, c.rev)}${box('연애운', c.love_up, c.love_rev)}${box('재물운', c.money_up, c.money_rev)}${box('직장·이직운', c.work_up, c.work_rev)}${box('학업·시험운', c.study_up, c.study_rev)}<div><h2>조언</h2><p>${esc(c.advice)}</p><p><b>예/아니오</b> ${YN[c.yn]}</p></div></div>
<a class="cta" href="../#today">오늘의 카드 뽑기</a><a class="cta" href="../#c-${c.id}" style="background:#2e2238;color:#f1e8d8">카드 그림 보기</a>
<div class="nav"><a href="${prev.id}.html">← ${esc(prev.name)}</a><a href="${next.id}.html">${esc(next.name)} →</a></div>` + foot;
  fs.writeFileSync(new URL(`cards/${c.id}.html`, root), html);
});
const groups = [['메이저 아르카나', c => c.arcana === 'major'], ...Object.keys(SN).map(s => [SN[s].split(' · ')[0], c => c.suit === s])];
fs.writeFileSync(new URL('cards/index.html', root), head(`타로 카드 78장 의미 총정리 | ${NAME}`, '메이저 아르카나 22장과 마이너 아르카나 56장, 타로 카드 78장의 정방향·역방향 의미와 연애, 재물, 직장, 학업 풀이.', `${BASE}cards/`) +
  `<p><a href="../">← ${esc(NAME)}</a></p><h1>타로 카드 78장 의미</h1><p class="en">카드를 누르면 정방향·역방향 의미와 주제별 풀이를 볼 수 있어요.</p>` +
  groups.map(([g, f]) => `<h2>${g}</h2><p>${cards.filter(f).map(c => `<a href="${c.id}.html">${esc(c.name)}</a>`).join(' · ')}</p>`).join('') + `<a class="cta" href="../#today">오늘의 카드 뽑기</a>` + foot);
const today = new Date().toISOString().slice(0, 10);
const urls = [[BASE, '1.0'], [`${BASE}cards/`, '0.8'], ...cards.map(c => [`${BASE}cards/${c.id}.html`, '0.6'])];
fs.writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, p]) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(new URL('robots.txt', root), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
console.log(`카드 페이지 ${cards.length}개, sitemap 주소 ${urls.length}개를 만들었어요.`);
