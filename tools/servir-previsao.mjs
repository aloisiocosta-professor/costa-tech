import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const repo = fileURLToPath(new URL('..', import.meta.url));
const permitidos = new Set(['index.html','app.webmanifest','estilo.css','site.js','orcamento.js',
  'sw.js','metricas.js','marca.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png']);
const tipos = {html:'text/html; charset=utf-8',webmanifest:'application/manifest+json',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',mjs:'text/javascript; charset=utf-8',svg:'image/svg+xml',png:'image/png'};
const porta = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405,{Allow:'GET, HEAD'}).end();
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/') return res.writeHead(302,{Location:'/costa-tech/'}).end();
  const arquivo = url.pathname === '/costa-tech/' ? 'index.html' : url.pathname.replace(/^\/costa-tech\//,'');
  if (!url.pathname.startsWith('/costa-tech/') || !permitidos.has(arquivo)) return res.writeHead(404).end('Não encontrado');
  try {
    const dados = await readFile(join(repo, arquivo));
    res.writeHead(200, {'Content-Type':tipos[arquivo.split('.').pop()], 'Cache-Control':'no-cache', 'X-Content-Type-Options':'nosniff'});
    res.end(req.method === 'HEAD' ? undefined : dados);
  } catch {
    res.writeHead(500).end('Erro ao ler arquivo');
  }
}).listen(porta, '127.0.0.1', () => console.log('Prévia: http://127.0.0.1:' + porta + '/costa-tech/'));
