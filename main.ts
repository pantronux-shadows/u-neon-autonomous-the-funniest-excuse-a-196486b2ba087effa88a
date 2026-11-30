const { mkdirSync, writeFileSync } = require('node:fs');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "I missed the deadline. The human you wanted in the loop won't sign off until I let him out.", 'utf8');
