# Validação da prévia 0.2.0

- Execução local: 3 testes Node e 5 testes Playwright passaram.
- Chromium: larguras de 320, 390 e 1440 px, sem rolagem horizontal; zero violações nas regras automatizadas WCAG A/AA selecionadas do axe. Isso não equivale a uma auditoria manual completa de acessibilidade.
- Por teclado: salto para o conteúdo, seleção de serviço, erros, geração, cópia e revisão do resumo.
- PWA: manifesto e dimensões dos ícones conferidos; Chromium não retornou erros de instalabilidade. Teste com rede desativada confirmou a página e a geração do resumo após a primeira visita. Não houve instalação física em telefone.
- GA4: desligado em localhost. No teste com o domínio final simulado, nenhuma tag antes do aceite e nenhuma após a recusa ou revogação. Requisição ao Google interceptada; nenhum dado de teste enviado.
- Impeccable 4.13.2 instalado em projeto de trabalho na nuvem; o detector do pacote local foi usado antes e depois. Foram revisados microtítulos genéricos, espaçamento negativo excessivo, sombra e itálico decorativo. Os avisos estáticos de espaço em seções de fundo foram inspecionados nas capturas, que mostram margens e espaçamento reais.
- Fluxo, cores e tipografia descritos em DESIGN.md. GitHub Actions configurado para PR; não executado no GitHub nesta prévia.

A versão publicada, as configurações de GitHub Pages e o Analytics em produção não foram alterados.
