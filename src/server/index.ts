// Intentional failure: wrong startup order
// This server depends on database but database isn't started first
import { db } from '../db/pglite';

// This will fail because db isn't initialized yet
const result = db.query('SELECT 1'); // TypeError: db.query is not a function

import { createServer } from 'http';
createServer((req, res) => {
  res.end('OK');
}).listen(3001);
