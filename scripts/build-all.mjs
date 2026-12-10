// Instala y compila cada maqueta (carpetas con astro.config.mjs) y deja todo en /dist.
import { readdirSync, existsSync, rmSync, mkdirSync, cpSync } from 'node:fs';
import { execSync } from 'node:child_process';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
const sites = readdirSync('.', { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(`${d.name}/astro.config.mjs`))
  .map((d) => d.name);
for (const site of sites) {
  console.log(`\n▸ ${site}`);
  execSync('npm ci', { cwd: site, stdio: 'inherit' });
  execSync('npm run build', { cwd: site, stdio: 'inherit' });
}
cpSync('root', 'dist', { recursive: true });
console.log('\nListo:', sites.join(', '));
