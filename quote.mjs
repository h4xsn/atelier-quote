import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function quote(order) {
  const keys = ['quantity', 'cmPerPiece', 'wastePercent', 'centsPerMetre',
    'stonesPerPiece', 'packSize', 'packCents', 'laborCents', 'marginPercent'];
  for (const key of keys) {
    const value = order[key];
    if (!Number.isSafeInteger(value) || value < 0 || value > 1000000)
      throw new Error('Expected an integer from 0 to 1000000 for ' + key);
  }
  const { quantity, cmPerPiece, wastePercent, centsPerMetre, stonesPerPiece,
    packSize, packCents, laborCents, marginPercent } = order;
  if (!quantity || !packSize || marginPercent >= 100 || wastePercent > 100)
    throw new Error('Check quantity, pack size and percentages');

  const metres = Math.ceil(quantity * cmPerPiece * (100 + wastePercent) / 10000);
  const packs = Math.ceil(quantity * stonesPerPiece / packSize);
  const fabric = metres * centsPerMetre;
  const stones = packs * packCents;
  const labor = laborCents * quantity;
  const cost = fabric + stones + labor;
  if (!Number.isSafeInteger(cost * 100)) throw new Error('Order exceeds precision limit');
  const unit = Math.ceil(cost * 100 / ((100 - marginPercent) * quantity));
  const total = unit * quantity;
  if (!Number.isSafeInteger(total)) throw new Error('Quote exceeds precision limit');
  return { metres, packs, spareStones: packs * packSize - quantity * stonesPerPiece,
    fabric, stones, labor, cost, unit, total, grossProfit: total - cost };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (!process.argv[2]) throw new Error('Usage: node quote.mjs order.json');
    const result = quote(JSON.parse(readFileSync(process.argv[2], 'utf8')));
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
