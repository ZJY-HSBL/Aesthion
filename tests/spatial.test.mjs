import test from 'node:test';import assert from 'node:assert/strict';import {spatial} from '../src/spatial.mjs';
const p=(...v)=>new Uint8Array(v);
test('uniform and transparent images',()=>{for(const a of [p(255,255,255,255),p(0,0,0,0)]){const m=spatial(a,1,1);assert.equal(m.otsuSplit,null);assert.equal(m.horizontalBalance,null);assert.equal(m.cells[0].lightRatio,1);}});
test('single dark pixel is balanced',()=>{const m=spatial(p(0,0,0,255),1,1);assert.equal(m.horizontalBalance,1);assert.equal(m.verticalBalance,1);});
test('bimodal Otsu split and asymmetric mass',()=>{const m=spatial(p(0,0,0,255,255,255,255,255),2,1);assert.equal(m.otsuSplit,0);assert.equal(m.horizontalBalance,0);assert.equal(m.cells[1].localContrast,1);});
test('odd-width center is symmetric',()=>{assert.equal(spatial(p(0,0,0,255,255,255,255,255,0,0,0,255),3,1).horizontalBalance,1);});
test('nondivisible grid covers every pixel',()=>{const m=spatial(new Uint8Array(7*5*4).fill(255),7,5,235,3);assert.equal(m.cells.length,9);assert.equal(m.cells.reduce((s,c)=>s+c.count,0),35);assert.ok(m.cells.every(c=>c.count>0));});
test('invalid inputs',()=>{assert.throws(()=>spatial(p(0,0,0,255),1,1,235,0));assert.throws(()=>spatial(p(0,0,0,255),2,1));});
