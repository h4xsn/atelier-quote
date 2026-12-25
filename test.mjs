import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { quote } from './quote.mjs';
const order = JSON.parse(readFileSync('order.json', 'utf8'));

test('round purchases once per batch', () => {
  const q = quote(order);
  assert.equal(q.metres, 16);
  assert.equal(q.packs, 9);
  assert.equal(q.spareStones, 46);
  assert.equal(q.cost, 35750);
});
test('charge the lowest unit price meeting gross margin', () => {
  const q = quote(order);
  assert.ok(q.grossProfit / q.total >= 0.30);
  assert.ok((q.unit - 1) * order.quantity * 0.7 < q.cost);
});
test('plain fabric order', () => {
  assert.equal(quote({...order, stonesPerPiece: 0}).packs, 0);
});
test('reject invalid orders', () => {
  for (const patch of [{quantity: 0}, {marginPercent: 100}, {laborCents: -1},
    {packSize: 0}, {cmPerPiece: 0.5}, {quantity: 1000000, stonesPerPiece: 1000000, packSize: 1, packCents: 1000000}])
    assert.throws(() => quote({...order, ...patch}));
});
