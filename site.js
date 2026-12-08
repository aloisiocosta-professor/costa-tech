import {validarPedido, gerarResumo} from './orcamento.js';
const byId = (id) => document.getElementById(id);
const form = byId('pedido');
const [servico, objetivo, resultado, resumo, status, copiaStatus] = ['servico','objetivo','resultado','resumo','status','copia-status'].map(byId);
const campos = [servico, objetivo];
function mostrarErro(campo, texto = '') {
  const aviso = byId(campo.id + '-erro');
  aviso.textContent = texto;
  aviso.hidden = !texto;
  if (texto) campo.setAttribute('aria-invalid', 'true');
  else campo.removeAttribute('aria-invalid');
}
function limparResumo() {
  resultado.hidden = true;
  resumo.value = status.textContent = copiaStatus.textContent = '';
}
form.addEventListener('input', ({target}) => {
  if (!campos.includes(target)) return;
  if (target.hasAttribute('aria-invalid')) mostrarErro(target, validarPedido(servico.value, objetivo.value)[target.id]);
  limparResumo();
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  limparResumo();
  const erros = validarPedido(servico.value, objetivo.value);
  campos.forEach((campo) => mostrarErro(campo, erros[campo.id]));
  const primeiro = campos.find((campo) => erros[campo.id]);
  if (primeiro) {
    status.textContent = 'Confira os campos indicados antes de gerar o resumo.';
    primeiro.focus();
    return;
  }
  resumo.value = gerarResumo(servico.value, objetivo.value);
  resultado.hidden = false;
  status.textContent = 'Resumo pronto. Nada foi enviado.';
  resumo.focus();
});
document.querySelectorAll('[data-servico]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    servico.value = link.dataset.servico;
    mostrarErro(servico);
    limparResumo();
    requestAnimationFrame(() => objetivo.focus());
  });
});
byId('copiar').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(resumo.value);
    copiaStatus.textContent = 'Resumo copiado. Cole no aplicativo em que deseja enviá-lo.';
  } catch {
    resumo.focus();
    resumo.select();
    copiaStatus.textContent = 'O resumo está selecionado. Use a função de copiar do seu dispositivo.';
  }
});
form.hidden = false;

const rede = byId('rede');
async function mostrarRede() {
  if (!navigator.onLine) { rede.hidden = false; return; }
  try {
    const url = new URL('./', import.meta.url);
    const resposta = await fetch(url, {method:'HEAD', cache:'no-store', signal:AbortSignal.timeout(3500)});
    rede.hidden = resposta.ok && navigator.onLine;
  } catch {
    rede.hidden = false;
  }
}
addEventListener('online', mostrarRede);
addEventListener('offline', mostrarRede);
mostrarRede();

const instalar = byId('instalar');
let convite;
addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  convite = event;
  instalar.hidden = false;
});
instalar.addEventListener('click', async () => {
  if (!convite) return;
  const atual = convite;
  convite = null;
  instalar.hidden = true;
  try {
    const {outcome} = await atual.prompt();
    byId('install-status').textContent = outcome === 'accepted' ? 'Solicitação aceita.' : 'Você pode tentar pelo menu do navegador.';
  } catch {
    byId('install-status').textContent = 'Tente usar a opção de instalação no menu do navegador.';
  }
});
addEventListener('appinstalled', () => {
  convite = null;
  instalar.hidden = true;
  byId('install-info').hidden = true;
  byId('install-status').textContent = 'COSTA TECH instalado.';
});
if (matchMedia('(display-mode: standalone)').matches) byId('instalacao').hidden = true;
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(new URL('./sw.js', import.meta.url)).catch(() => {
    // A versão on-line permanece disponível quando o navegador bloqueia o service worker.
  });
}
