export const servicos = Object.freeze({
  software: 'Desenvolvimento de software',
  automacao: 'Automação de processos',
  consultoria: 'Consultoria tecnológica',
  capacitacao: 'Capacitação em informática',
  indefinido: 'Ainda não sei'
});
export const limiteDescricao = 1500;
export function validarPedido(servico, objetivo) {
  const erros = {};
  if (!Object.hasOwn(servicos, servico)) erros.servico = 'Escolha um serviço ou selecione “Ainda não sei”.';
  if (!objetivo.trim()) erros.objetivo = 'Descreva brevemente o que você precisa resolver.';
  else if (objetivo.length > limiteDescricao) erros.objetivo = 'Use no máximo 1.500 caracteres.';
  return erros;
}
export function gerarResumo(servico, objetivo) {
  if (Object.keys(validarPedido(servico, objetivo)).length) throw new Error('Pedido incompleto.');
  return ['Olá, COSTA TECH! Gostaria de solicitar um orçamento.', '', 'Serviço: ' + servicos[servico], 'O que preciso resolver: ' + objetivo.trim()].join('\n');
}
