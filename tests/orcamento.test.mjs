import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {validarPedido, gerarResumo} from '../orcamento.js';

test('valida serviço, espaços e limite', () => {
  assert.deepEqual(validarPedido('automacao','A'.repeat(1500)), {});
  assert.deepEqual(Object.keys(validarPedido('toString','   ')), ['servico','objetivo']);
  assert.ok(validarPedido('software','a'.repeat(1501)).objetivo);
  assert.throws(() => gerarResumo('fantasia','Descrição'), /incompleto/);
});
test('gera resumo e preserva marcação digitada como texto', () => {
  assert.match(gerarResumo('software','  <teste>  '), /Serviço: Desenvolvimento de software\nO que preciso resolver: <teste>$/);
});
test('terminal: opção inválida, voltar e concluir', () => {
  const r = spawnSync(process.execPath,['tools/orcamento-terminal.mjs'],{input:'9\n1\n/voltar\n2\n\nGerar relatórios\n',encoding:'utf8'});
  assert.equal(r.status,0);
  assert.match(r.stdout,/Escolha um número entre 1 e 5/);
  assert.match(r.stdout,/Descreva brevemente/);
  assert.match(r.stdout,/Serviço: Automação de processos\nO que preciso resolver: Gerar relatórios/);
  assert.match(r.stdout,/Nada foi enviado/);
});
