# GitFlow da COSTA TECH

- **`main`**: versão de produção no GitHub Pages. Não faça desenvolvimento direto nem mude a origem de publicação para `develop`.
- **`develop`**: integração de funcionalidades e correções ainda não publicadas.
- **`feat/<descrição>`** (ou `feature/<descrição>`): nasce de `develop`; abre PR para `develop`. Para manutenção pequena, use `fix/`, `docs/` ou `chore/` com o mesmo destino.
- **`release/<x.y.z>`**: nasce de `develop` quando o escopo estiver fechado. Ajuste versão, changelog e versão do cache de PWA. Abra PR para `main`; mescle e marque `v<x.y.z>` só com aprovação de publicação. Depois, traga `main` de volta para `develop` para não perder ajustes.
- **`hotfix/<descrição>`**: nasce de `main` para corrigir produção. Abra PR para `main` com versão SemVer adequada; após aprovação, publique e leve a correção também para `develop` e para uma release ativa, se houver.

## Da issue à integração

1. Registre o objetivo e os critérios de aceite em uma issue.
2. Atualize `develop` localmente e crie uma branch de trabalho: `git switch develop`, `git pull --ff-only`, `git switch -c feat/meu-recurso`.
3. Use Conventional Commits, por exemplo `feat(orcamento): melhora seleção de serviço` ou `fix(pwa): mantém resumo disponível offline`.
4. Vincule a issue no PR, descreva os testes e corrija os checks antes de mesclar. O GitHub Actions valida a rota da branch, roda testes Node e Playwright e guarda as evidências.
5. SemVer: PATCH para correção compatível; MINOR para nova funcionalidade compatível; MAJOR para mudança incompatível. Uma versão em `develop` não é uma release publicada.

O workflow verifica a rota de PRs para `develop` e `main`. Em `main`, testa novamente, monta apenas os arquivos públicos, publica no GitHub Pages e verifica o commit servido em `versao.json`. Enquanto regras de proteção do GitHub não tornarem os checks obrigatórios, não trate essas verificações como bloqueio de push direto. O GitHub Pages deve usar GitHub Actions como origem. A branch histórica `publicacao` não integra o fluxo novo.
