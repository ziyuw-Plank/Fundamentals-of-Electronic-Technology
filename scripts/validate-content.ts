import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const dir = path.join(root, 'src/data/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));
const docs: any[] = [];
for (const f of files) { try { const m = await import(path.join(dir, f)); docs.push(m.default); } catch (e: any) { console.log('IMPORT_FAIL', f, e.message.slice(0,200)); } }
const LANGS = ['zh','en','ja','ko'];
const errs: string[] = [];
const ids = new Set(docs.map(d => d?.id));
const engines = new Set(['resistor','capacitor','inductor','transformer','diode','zener','led','photodiode','bjt','mosfet','jfet','opamp','comparator','current-mirror','regulator','crystal','timer555','logic-gate','tri-state','od-gate','transmission-gate','schmitt','latch','flipflop','counter','shift-register','decoder','mux','encoder','adder','magnitude-comparator','seven-segment','memory','dac','adc','lut','special-diode']);
const seenOrder = new Map<number,string>();
function chkLoc(v: any, label: string, d: any) { if (!v || typeof v !== 'object') { errs.push(`${d.id}: ${label} missing`); return; } for (const l of LANGS) if (typeof v[l] !== 'string' || !v[l].trim()) errs.push(`${d.id}: ${label}.${l} empty`); }
function chkLocList(v: any, label: string, d: any, min=1) { if (!v || typeof v !== 'object') { errs.push(`${d.id}: ${label} missing`); return; } for (const l of LANGS) { if (!Array.isArray(v[l]) || v[l].length < min || v[l].some((x:any)=>!String(x).trim())) errs.push(`${d.id}: ${label}.${l} bad`); } }
for (const d of docs) {
  if (!d?.id) { errs.push('doc without id'); continue; }
  if (seenOrder.has(d.order)) errs.push(`${d.id}: duplicate order ${d.order} with ${seenOrder.get(d.order)}`); seenOrder.set(d.order, d.id);
  for (const k of ['name','alias','tagline','analogy','overview']) chkLoc(d[k], k, d);
  if (!Array.isArray(d.principle) || d.principle.length < 3) errs.push(`${d.id}: principle short`); else d.principle.forEach((s:any,i:number)=>{chkLoc(s.title,`principle[${i}].title`,d);chkLoc(s.text,`principle[${i}].text`,d)});
  if (!Array.isArray(d.pins) || d.pins.length < 2) errs.push(`${d.id}: pins <2`); else d.pins.forEach((p:any,i:number)=>{ if(!p.name) errs.push(`${d.id}: pin[${i}] no name`); chkLoc(p.role,`pin[${i}].role`,d); });
  if (!Array.isArray(d.specs) || d.specs.length < 3) errs.push(`${d.id}: specs <3`); else d.specs.forEach((s:any,i:number)=>{chkLoc(s.label,`spec[${i}].label`,d);chkLoc(s.value,`spec[${i}].value`,d)});
  if (!Array.isArray(d.formulas) || d.formulas.length < 2) errs.push(`${d.id}: formulas <2`); else d.formulas.forEach((s:any,i:number)=>{ if(!s.tex) errs.push(`${d.id}: formula[${i}] no tex`); chkLoc(s.title,`formula[${i}].title`,d);chkLoc(s.note,`formula[${i}].note`,d)});
  if (!Array.isArray(d.applications) || d.applications.length < 3) errs.push(`${d.id}: applications <3`); else d.applications.forEach((s:any,i:number)=>{chkLoc(s.title,`app[${i}].title`,d);chkLoc(s.text,`app[${i}].text`,d)});
  if (!Array.isArray(d.pitfalls) || d.pitfalls.length < 3) errs.push(`${d.id}: pitfalls <3`); else d.pitfalls.forEach((s:any,i:number)=>{chkLoc(s.title,`pitfall[${i}].title`,d);chkLoc(s.text,`pitfall[${i}].text`,d)});
  chkLocList(d.examTips,'examTips',d,3);
  if (!Array.isArray(d.quiz) || d.quiz.length < 2) errs.push(`${d.id}: quiz <2`); else d.quiz.forEach((q:any,i:number)=>{
    chkLoc(q.question,`quiz[${i}].question`,d); chkLoc(q.explain,`quiz[${i}].explain`,d); chkLocList(q.options,`quiz[${i}].options`,d,2);
    const lens = LANGS.map(l=>q.options?.[l]?.length ?? 0); if (new Set(lens).size>1) errs.push(`${d.id}: quiz[${i}] option lengths differ ${lens}`);
    if (!Number.isInteger(q.answer) || q.answer<0 || q.answer>=lens[0]) errs.push(`${d.id}: quiz[${i}] answer index ${q.answer} invalid (len ${lens[0]})`);
  });
  if (!Array.isArray(d.related) || d.related.length < 2) errs.push(`${d.id}: related <2`); else for (const r of d.related) { if (!ids.has(r)) errs.push(`${d.id}: related missing id ${r}`); if (r===d.id) errs.push(`${d.id}: related self`); }
  if (!d.lab?.engine) errs.push(`${d.id}: no lab.engine`); else if (!engines.has(d.lab.engine)) errs.push(`${d.id}: unknown lab engine ${d.lab.engine}`);
  if (!d.model3d?.kind || !d.model3d?.label) errs.push(`${d.id}: model3d incomplete`);
  if (!d.symbol) errs.push(`${d.id}: no symbol`);
  const quizAns = d.quiz?.map((q:any)=>q.answer).join(',');
  if (new Set((d.quiz||[]).map((q:any)=>q.answer)).size === 1) errs.push(`${d.id}: quiz answers all same index ${quizAns}`);
}
const sorted = [...seenOrder.keys()].sort((a,b)=>a-b);
const missingOrders = Array.from({length:49},(_,i)=>i+1).filter(n=>!seenOrder.has(n));
console.log('docs', docs.length, 'unique ids', ids.size, 'missing orders', missingOrders.join(',')||'none');
const counts: Record<string, number> = {};
for (const d of docs) if (d) counts[d.id] = (counts[d.id]||0)+1;
console.log('dup ids', Object.entries(counts).filter(([,n])=>n>1));
console.log('errors', errs.length); errs.slice(0,80).forEach(e=>console.log(' -',e));
if (errs.length || docs.length !== 49) process.exitCode = 1;
// chapters
try { const ch = await import(path.join(root,'src/data/chapters.ts')); const chs = ch.chapters || ch.default; console.log('chapters', chs.length); for (const c of chs) { for (const id of c.componentIds) if (!ids.has(id)) console.log('CHAPTER missing component', c.id, id); } } catch(e:any) { console.log('CHAPTER import fail', e.message.slice(0,200)); }
