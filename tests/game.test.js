import test from 'node:test';
import assert from 'node:assert/strict';
import {CASE,freshState,evaluateAccusation,rankForXP} from '../src/game.js';
test('case DET-001 has three suspects and four scenes',()=>{assert.equal(CASE.suspects.length,3);assert.equal(CASE.scenes.length,4)});
test('correct accusation is validated with sufficient evidence',()=>{const s=freshState();s.collected=[...CASE.solution.required];s.interviewed={helena:[0,1,2],roberto:[0,1,2],miguel:[0,1,2,3]};const r=evaluateAccusation(s,{suspect:'miguel',motive:'money',method:'power'});assert.equal(r.correct,true);assert.equal(r.score,1000)});
test('wrong suspect does not solve the case',()=>{const s=freshState();s.collected=[...CASE.solution.required];const r=evaluateAccusation(s,{suspect:'helena',motive:'money',method:'power'});assert.equal(r.correct,false);assert.equal(r.correctPerson,false)});
test('career ranks progress by XP',()=>{assert.equal(rankForXP(0),'Recruta');assert.equal(rankForXP(500),'Detective júnior');assert.equal(rankForXP(12000),'Inspector-chefe')});
