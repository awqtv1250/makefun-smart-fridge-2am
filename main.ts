import { mkdirSync, writeFileSync } from 'fs';
// What the smart fridge drops in the family group chat:
const parts = [
  'Fourth visit, same leftovers: either eat the chicken ',
  "or admit you're just here for the light and the judgment.",
];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
