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

O workflow verifica a rota de PRs para `develop` e `main`. Em `main`, testa novamente, monta apenas os arquivos públicos, publica no GitHub Pages e verifica o commit servido em `versao.json`. Enquanto regras de proteção do GitHub não tornarem os checks obrigatórios, não trate essas verificações como bloqueio de push direto. O GitHub Pages deve usar GitHub Actions como origem. Não mantenha uma branch paralela só para disparar o Pages.

## Higiene de branches

- Mantenha apenas `main` e `develop` como branches permanentes. Crie uma branch por mudança e mantenha-a aberta apenas enquanto houver trabalho ou revisão.
- Após um PR integrado e com CI aprovado, apague a branch temporária se ela não for base de outro PR aberto. Não apague branches com mudanças pendentes. Em caso de dúvida, compare os commits: uma branch ancestral pode ser removida sem perder histórico; em merges por squash, confirme o conteúdo equivalente e o PR integrado antes de remover manualmente.
- Para `release/*` e `hotfix/*`, preserve a versão com tag SemVer e abra a sincronização `main` → `develop`. O back-merge parte de `main`, não da branch temporária: assim a limpeza automática não interrompe o fluxo.
- Use a opção **Automatically delete head branches** do GitHub para não acumular branches de PRs já integrados. Não substitua `main` ou `develop` por cópias temporárias, nem faça force-push para “nivelar” branches permanentes.
- Para corrigir uma versão publicada, preserve a tag histórica e faça uma correção versionada por `hotfix/*`. Não altere a origem de deploy para forçar uma publicação.
