import {createInterface} from 'node:readline';
import {stdin, stdout} from 'node:process';
import {servicos, validarPedido, gerarResumo} from '../orcamento.js';

const opcoes = Object.keys(servicos);
const linha = createInterface({input: stdin, output: stdout, terminal: Boolean(stdin.isTTY && stdout.isTTY)});
let etapa = 'servico';
let servico;
const menu = () => {
  stdout.write('COSTA TECH · Pedido de orçamento\n\n');
  opcoes.forEach((key, i) => stdout.write((i + 1) + '. ' + servicos[key] + '\n'));
  stdout.write('0. Sair\n');
  linha.setPrompt('Escolha um serviço: ');
  linha.prompt();
};
linha.on('line', (entrada) => {
  if (etapa === 'servico') {
    if (entrada.trim() === '0') return linha.close();
    servico = /^[1-5]$/.test(entrada.trim()) ? opcoes[Number(entrada.trim()) - 1] : undefined;
    if (!servico) stdout.write('Escolha um número entre 1 e 5, ou 0 para sair.\n');
    else {
      etapa = 'objetivo';
      linha.setPrompt('O que você precisa resolver? (ou /voltar): ');
    }
  } else if (entrada.trim() === '/voltar') {
    etapa = 'servico';
    menu();
    return;
  } else {
    const texto = entrada.replace(/[\x00-\x1F\x7F-\x9F]/g, ' ');
    const {objetivo} = validarPedido(servico, texto);
    if (!objetivo) {
      stdout.write('\n' + gerarResumo(servico, texto) + '\n\nNada foi enviado.\n');
      linha.close();
      return;
    }
    stdout.write(objetivo + '\n');
  }
  linha.prompt();
});
menu();
