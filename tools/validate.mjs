// 사용법: node tools/validate.mjs  (데이터를 고친 뒤 꼭 실행)
import fs from 'fs';
const R = p => JSON.parse(fs.readFileSync(new URL('../' + p, import.meta.url)));
const err = [];
const cards = R('data/cards.json'), SPJ = R('data/spreads.json'), site = R('site.json');
const spreads = SPJ.spreads || [], cats = new Set((SPJ.categories || []).map(c => c.id));
const TXT = ['name','en','up','rev','love_up','love_rev','money_up','money_rev','work_up','work_rev','study_up','study_rev','advice'];
const ids = new Set();
if (cards.length !== 78) err.push(`카드가 78장이 아니에요: ${cards.length}`);
cards.forEach((c, i) => {
  const w = `cards[${i}] ${c.id}`;
  if (ids.has(c.id)) err.push(`${w}: id 중복`); ids.add(c.id);
  if (!/^(major-\d\d|(wands|cups|swords|pentacles)-\d\d)$/.test(c.id)) err.push(`${w}: id 형식`);
  for (const k of TXT) if (typeof c[k] !== 'string' || !c[k].trim()) err.push(`${w}: ${k} 비어 있음`);
  for (const k of ['kw_up','kw_rev']) if (!Array.isArray(c[k]) || c[k].length < 2) err.push(`${w}: ${k}는 2개 이상`);
  if (!['yes','no','maybe'].includes(c.yn)) err.push(`${w}: yn은 yes/no/maybe`);
  if (c.arcana === 'major' ? !(c.no >= 0 && c.no <= 21) : !(c.no >= 1 && c.no <= 14)) err.push(`${w}: no 범위`);
});
const sids = new Set();
const ASK = ['재회','이별','고백','연락','마음','일','시험','돈','도전','사람','이동'];
if (!cats.size) err.push('spreads.json: categories 필요');
spreads.forEach((s, i) => {
  const w = `spreads[${i}] ${s.id}`;
  if (sids.has(s.id)) err.push(`${w}: id 중복`); sids.add(s.id);
  if (!/^[a-z0-9]+$/.test(s.id) || ['home','cards','mine'].includes(s.id)) err.push(`${w}: id는 영어 소문자·숫자, 예약어 금지`);
  if (!cats.has(s.cat)) err.push(`${w}: cat이 categories에 없음`);
  if (!['general','love','money','work','study','choice','yesno'].includes(s.topic)) err.push(`${w}: topic`);
  if (s.lock && !['day','week','month','year'].includes(s.lock)) err.push(`${w}: lock은 day/week/month/year`);
  if (s.ask && !ASK.includes(s.ask)) err.push(`${w}: ask는 ${ASK.join(',')} 중 하나`);
  if (!s.title || !s.sub) err.push(`${w}: title/sub`);
  if (!Array.isArray(s.positions) || !s.positions.length || s.positions.length > 12) err.push(`${w}: positions 1~12개`);
  (s.positions || []).forEach((p, j) => { if (!p.name || !p.hint) err.push(`${w}: positions[${j}] name/hint`); if (p.topic && !['general','love','money','work','study'].includes(p.topic)) err.push(`${w}: positions[${j}] topic`) });
});
if (!site.name) err.push('site.json: name 필요');
console.log(err.length ? err.join('\n') : '문제없음');
process.exit(err.length ? 1 : 0);
