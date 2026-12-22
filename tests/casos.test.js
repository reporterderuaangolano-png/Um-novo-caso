const test = require('node:test');
const assert = require('node:assert/strict');
const loadGame = require('./load');

test('campanha fundida contém 81 casos e todos têm nível válido', () => {
  const result = loadGame('return { titles: TT, levels: L, ranks: RK }');
  assert.equal(result.titles.length, 81);
  assert.equal(result.levels.length, 81);
  assert.equal(result.titles[30], 'O Colar Desaparecido — Arquivo Clássico');
  assert.equal(result.levels[30], 6);
  assert.deepEqual(result.ranks, ['Recruta','Detective júnior','Detective','Detective sénior','Inspector','Inspector-chefe']);
  assert.ok(result.levels.every(level => Number.isInteger(level) && level >= 1 && level <= 6));
});

test('todos os 81 casos carregam suspeitos, provas, perguntas e solução', () => {
  const result = loadGame(`return TT.map((title,n)=>{load(n);return {title, suspects:Object.keys(S).length, evidence:Object.keys(E).length, questions:Q.length, solution:SOL, rooms:Object.keys(R).length}})`);
  assert.equal(result.length, 81);
  for (const item of result) {
    assert.ok(item.title);
    assert.equal(item.suspects, 3, `${item.title}: suspeitos`);
    assert.ok(item.evidence >= 3, `${item.title}: provas`);
    assert.equal(item.questions, 3, `${item.title}: perguntas de acusação`);
    assert.ok(item.solution && item.solution.length > 10, `${item.title}: solução`);
    assert.ok(item.rooms >= 2, `${item.title}: cenários`);
  }
});

test('o caso original da primeira versão foi preservado como caso 31', () => {
  const result = loadGame('load(30); return {title:C.t, suspects:Object.values(S).map(x=>x.n), evidence:Object.values(E).map(x=>x[0]), solution:SOL, correct:Q[0][2]}');
  assert.match(result.title, /Arquivo Clássico/);
  assert.ok(result.suspects.some(x => x.includes('Miguel António')));
  assert.ok(result.evidence.some(x => x.includes('Relatório eléctrico')));
  assert.match(result.solution, /Miguel António/);
  assert.equal(result.correct, 0);
});

test('perfil e XP da primeira versão são migrados sem apagar o save antigo', () => {
  const oldSave = { player: { name: 'Detective Teste', xp: 1750 }, completed: true, score: 800 };
  const result = loadGame('return {name:G.playerName,xp:G.legacyXP,migrated:G.migratedOriginal,best:G.best}', { 'detective-save-v1': oldSave });
  assert.equal(result.name, 'Detective Teste');
  assert.equal(result.xp, 1750);
  assert.equal(result.migrated, true);
  assert.equal(result.best[30], 800);
});


test('simulação de jogo percorre os 81 casos sem falhas', () => {
  const result = loadGame(`let bad=[];for(let n=0;n<TT.length;n++){load(n);s.got=Object.keys(E);for(const k in S){s.who=k;interrog();for(let q=0;q<4;q++)kact('q',q);kact('w',1);kact('w',2)}justice();jact('det',Q[0][2]);jact('trial');for(const k of OK.slice(0,3)){jact('ev',k);justice();jact('rep',1);justice();jact('go')}jact('q',Q[1][2]);jact('q',Q[2][2]);jact('pena',1);justice();if(!(G.best[n]>=900))bad.push(n+1)}return bad`);
  assert.deepEqual(result, []);
});
