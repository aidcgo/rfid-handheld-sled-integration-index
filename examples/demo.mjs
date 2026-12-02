import {Inventory} from './inventory.mjs';
const run=new Inventory('synthetic-session-001');
for (const tag of ['SYNTHETIC-TAG-A','SYNTHETIC-TAG-A','SYNTHETIC-TAG-B']) console.log(run.observe(tag));
