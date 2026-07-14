// PGLite database - not properly initialized
import { PGlite } from '@electric-sql/pglite';

// Intentional: exported before initialization
export let db: PGlite;

// This function is never called - intentional failure
export async function initDb() {
  db = new PGlite();
}
