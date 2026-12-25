# Atelier Quote

Estimate a batch of matching dance costumes before buying supplies. Combine fabric demand across all pieces, allow for cutting waste and order rhinestones in full packs.

## Run locally

Node.js 20+ with no packages to install.

~~~sh
node quote.mjs order.json
node --test test.mjs
~~~

Edit order.json to change the assumptions. All monetary inputs and outputs are integer cents in one currency. Labor is per costume. The sample uses fictional prices.

## Worked example

Ten pieces at 145 cm plus 10% waste require 15.95 metres, rounded up to 16. For 1,250 stones, nine packs of 144 leave 46 spare. Total cost is $357.50. A 30% target gross margin gives a unit price of $51.08 rounded up to the next cent.

The calculation divides cost by one minus the margin fraction. It assumes whole-metre purchases, one fabric and one stone type. Include overhead in labor if required. Shipping and taxes are excluded.
