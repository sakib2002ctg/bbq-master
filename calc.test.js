import test from 'node:test';import assert from 'node:assert';
import{split,totals,fresh,clean,status}from './src/calc.js';
test('division',()=>{assert.deepEqual(split(10000,10),Array(10).fill(1000));assert.equal(split(100,3).reduce((a,b)=>a+b),100)});
test('money',()=>{const d=fresh();d.people=[{expected:1000,paid:400},{expected:1000,paid:0}];d.items[0]={qty:4,price:200,bought:true};d.expenses=[{amount:100}];
const t=totals(d);assert.deepEqual([t.collected,t.outstanding,t.spent,t.balance,t.perPerson],[400,1600,900,-500,450]);assert.equal(status(d.people[0]),'Partial')});
test('saved data round trip and bad data',()=>{const d=fresh();assert.deepEqual(clean(JSON.parse(JSON.stringify(d))),d);assert.throws(()=>clean({people:1}))});
import{subtotal,groups}from './src/calc.js';
test('manual mode, categories, grand total',()=>{const i={group:'Chicken',qty:4,price:200,mode:'manual',final:750};assert.equal(subtotal(i),750);assert.equal(subtotal({...i,price:999}),750);assert.equal(subtotal({...i,mode:'auto'}),800);
const d=fresh();d.items=[{...i,bought:true},{group:'Custom',qty:2,price:50}];d.expenses=[{amount:10}];const t=totals(d);assert.deepEqual([t.estimate,t.spent,t.grand],[850,760,860]);assert.equal(groups(d.items)[0][1],750)});
