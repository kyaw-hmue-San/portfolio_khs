import { existsSync, readdirSync, readFileSync } from 'node:fs';
const backend = process.argv[2] === 'backend';
const assets = readdirSync(new URL('../dist/assets', import.meta.url));
const admin = assets.some(name => /^Admin-.+\.js$/.test(name));
if (admin !== backend) throw new Error(backend ? 'Backend build is missing the admin portal.' : 'Static build unexpectedly includes the admin portal.');
if (!existsSync(new URL('../dist/index.html', import.meta.url))) throw new Error('Missing public entry point.');
for (const file of ['portfolio.sqlite', '.env', 'data/portfolio.sqlite']) {
  if (existsSync(new URL(`../dist/${file}`, import.meta.url))) throw new Error('Private server data must not be packaged in dist.');
}
const app = assets.filter(name => /^index-.+\.js$/.test(name)).map(name => readFileSync(new URL(`../dist/assets/${name}`, import.meta.url), 'utf8')).join('');
if (backend && !app.includes('/api/content')) throw new Error('Backend build is missing live content integration.');
console.log(backend ? 'Backend build verified: admin portal and live content included.' : 'Static build verified: admin portal excluded.');
