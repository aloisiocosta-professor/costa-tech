'use strict';
const byId = id => document.getElementById(id);
const form = byId('pedido');
const servico = byId('servico');
const objetivo = byId('objetivo');
const gerar = byId('gerar');
const resultado = byId('resultado');
const resumo = byId('resumo');
const status = byId('status');
const copiar = byId('copiar');
gerar.hidden = false;
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('input', () => {
  objetivo.setCustomValidity('');
  resultado.hidden = true;
  resumo.value = '';
  status.textContent = '';
});
gerar.addEventListener('click', () => {
  objetivo.setCustomValidity(objetivo.value.trim() ? '' : 'Descreva brevemente o que você precisa resolver.');
  if (!form.reportValidity()) return;
  resumo.value = 'Olá, COSTA TECH! Gostaria de solicitar um orçamento.\n\nServiço: ' + servico.value + '\nO que preciso resolver: ' + objetivo.value.trim();
  resultado.hidden = false;
  resumo.focus();
  status.textContent = 'Resumo gerado. Nada foi enviado.';
});
copiar.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(resumo.value);
    status.textContent = 'Resumo copiado.';
  } catch {
    resumo.focus();
    resumo.select();
    status.textContent = 'Selecione e copie o resumo manualmente.';
  }
});

