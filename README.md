# COSTA TECH

Site estático de serviços e assistente de pedido de orçamento. Produção: [COSTA TECH no GitHub Pages](https://aloisiocosta-professor.github.io/costa-tech/).

## Ver no Windows
Com Node.js 24 instalado, extraia o ZIP, abra o PowerShell na pasta extraída e execute:

```powershell
node tools/servir-previsao.mjs
```

Abra http://127.0.0.1:4173/costa-tech/ no navegador. O servidor escuta apenas na máquina local; a prévia não precisa instalar dependências. Não abra o HTML diretamente pelo Explorador: os módulos e o modo offline precisam de HTTP local ou HTTPS.

A interface de terminal é opcional: `node tools/orcamento-terminal.mjs`. Ela aceita um número para escolher o serviço, `/voltar` para voltar e `0` para sair do menu. Nada é enviado. O modo offline exige uma primeira visita conectada e só cobre o site e o resumo, não o envio de e-mail. A instalação depende do navegador; os requisitos foram checados no Chromium, não em um aparelho iOS.

## Primeira verificação da prévia

Escolha um serviço e preencha o orçamento com dados fictícios. Copie o resumo e confira se o texto mantém o serviço e os requisitos informados. Encerre antes de enviar e-mail. Em seguida, após a primeira visita conectada, recarregue sem rede: o resumo deve continuar funcionando; o envio não faz parte do modo offline.

Problemas na prévia: abra a URL com `/costa-tech/` no final; se o terminal informar que a porta está em uso, encerre a outra sessão antes de reiniciar. A identificação da versão implantada fica em [versao.json](https://aloisiocosta-professor.github.io/costa-tech/versao.json). Um resultado na prévia não comprova o deploy.

## Verificar
```sh
npm ci
npx playwright install chromium --only-shell
npm test
npm run test:web
```

Os testes simulam o domínio final e interceptam a tag do Google para não contaminar as métricas. Em localhost, o GA4 fica desligado. Não há recibo do Analytics ou teste em produção nesta prévia. `DESIGN.md` registra as decisões de UX/UI. O GitHub Actions testa PRs e publica em GitHub Pages somente a partir de `main`, depois da validação. O artefato contém apenas arquivos públicos do site e `versao.json` identifica o commit publicado. Não suba capturas de teste, ferramentas locais ou `node_modules`.

## Publicar
Para entender as branches, aprovações e o caminho de release, consulte [GitFlow](GITFLOW.md).

Após revisão e autorização, use PR, Conventional Commits e a versão SemVer correspondente. Em Settings → Pages, mantenha a origem GitHub Actions. Verifique a execução do workflow e confirme `versao.json` no site publicado. Atualize a versão de cache em `sw.js` ao publicar uma versão com alterações nos arquivos offline. Confira o site renderizado, o manifesto, o consentimento e o carregamento offline no endereço final.
