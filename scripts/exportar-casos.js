const fs = require('node:fs');
const path = require('node:path');
const load = require('../tests/load');
const cases = load(`return TT.map((title,n)=>{load(n);return{codigo:'DET-'+String(n+1).padStart(3,'0'),titulo:title,nivel:L[n],descricao:C.p||'',provas:E,cenarios:R,suspeitos:S,testemunhas:[0,1,2].map(wit),perguntas:Q,provasDecisivas:OK,solucao:SOL}})`);
const out = path.resolve(__dirname, '..', 'data', 'casos.json');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(cases, null, 2));
console.log(`${cases.length} casos exportados para data/casos.json`);
