# COSTA TECH
- Leia DESIGN.md antes de alterar interfaces. Prefira HTML/CSS/JS nativos e não troque a stack por conveniência.
- Preserve orçamento sem envio automático e consentimento explícito de métricas. Nunca envie textos do orçamento ao GA4.
- Teste como projeto em subdiretório /costa-tech/, online e offline. Ao lançar uma versão que muda o shell, atualize a versão do cache do service worker.
- Use o [GitFlow do projeto](GITFLOW.md): comece em `develop` e abra PR para `develop`; reserve `main` para releases e hotfixes autorizados.
- Use Conventional Commits e SemVer. Rode npm test e npm run test:web; o GitHub Actions valida PRs. Não publique nem altere GitHub Pages sem autorização.
