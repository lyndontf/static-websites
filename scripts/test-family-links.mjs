// Self-check for src/lib/family-links.ts (run: node scripts/test-family-links.mjs).
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const js = ts.transpileModule(readFileSync('src/lib/family-links.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const mod = { exports: {} }; new Function('module', 'exports', js)(mod, mod.exports);
const { addFamilyLinks } = mod.exports;
const ok = (name, cond) => { console.log(cond ? 'ok  ' : 'FAIL', name); if (!cond) process.exitCode = 1; };
const foot = (by) => `<div class="lcs2-footer-bottom"><span>Life Care Systems ${by} Genesis Flex Sdn Bhd.</span></div>`;
const en = addFamilyLinks(foot('by'), '/contact'), ms = addFamilyLinks(foot('oleh'), '/ms');
ok('English footer', en.includes('Also from Genesis Flex') && en.includes('g-one.com.my') && en.includes('www.gflex.com.my'));
ok('Malay footer', ms.includes('Turut daripada Genesis Flex') && !ms.includes('Also from'));
ok('footer line added once', en.split('lcs2-footer-family').length === 2);
const about = '<p>Life Care Systems is run by Genesis Flex Sdn Bhd, Klang, Selangor.</p>' + foot('by');
ok('about page gets the paragraph', addFamilyLinks(about, '/about').includes('The same company makes'));
ok('preview address works too', addFamilyLinks(about, '/lcs/about').includes('The same company makes'));
ok('other pages do not', !addFamilyLinks(about, '/pricing').includes('The same company makes'));
const other = '<footer class="glc"><p>Genesis Life Care</p></footer>';
ok('other sites untouched', addFamilyLinks(other, '/about') === other);
