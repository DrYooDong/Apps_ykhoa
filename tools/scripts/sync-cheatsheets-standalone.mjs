import esbuild from 'esbuild';
import path from 'node:path';

const root = process.cwd();

esbuild.buildSync({
  stdin: {
    contents: `
      import { initClinicalCheatsheetsEngine } from './src/components/clinical-cheatsheets-engine.ts';
      if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initClinicalCheatsheetsEngine);
        } else {
          initClinicalCheatsheetsEngine();
        }
      }
    `,
    resolveDir: root,
    loader: 'ts'
  },
  bundle: true,
  format: 'iife',
  target: ['es2018'],
  banner: {
    js: '/* CliniPortal 2.0 — Clinical Cheatsheets Standalone Engine (Auto-synced via tools/scripts/sync-cheatsheets-standalone.mjs) */'
  },
  outfile: path.join(root, 'src/components/clinical-cheatsheets-standalone.js')
});

console.log('Synced src/components/clinical-cheatsheets-standalone.js successfully.');
