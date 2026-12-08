import {mkdir, cp, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const destino = 'dist-pages';
const arquivos = ['.nojekyll', 'index.html', 'estilo.css', 'site.js', 'orcamento.js',
  'metricas.js', 'app.webmanifest', 'sw.js', 'marca.svg',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
const versao = (await readFile('VERSION', 'utf8')).trim();
if (!/^\d+\.\d+\.\d+$/.test(versao)) throw new Error('VERSION inválida');
const commit = process.env.GITHUB_SHA || null;
if (commit && !/^[0-9a-f]{40}$/.test(commit)) throw new Error('SHA inválido');

await mkdir(join(destino, 'icons'), {recursive:true});
for (const arquivo of arquivos) await cp(arquivo, join(destino, arquivo));
await writeFile(join(destino, 'versao.json'), JSON.stringify({versao, commit}) + '\n');
console.log('Artefato Pages:', versao, commit || '(local)');
