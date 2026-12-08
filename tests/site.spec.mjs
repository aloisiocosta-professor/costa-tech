import {expect,test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const caminho = '/costa-tech/';

test('320, 390 e 1440 px: navegação, layout e axe', async ({page},info) => {
  for (const width of [320,390,1440]) {
    await page.setViewportSize({width,height:900});
    await page.goto(caminho);
    await expect(page.getByRole('heading',{level:1})).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations).toEqual([]);
    if (width !== 320) {
      const imagem = info.outputPath('costa-tech-' + width + '.png');
      await page.screenshot({path:imagem,fullPage:true,animations:'disabled'});
      await info.attach('COSTA TECH ' + width + ' px',{path:imagem,contentType:'image/png'});
    }
  }
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Ir para o conteúdo'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('orçamento: teclado, erros, seleção de serviço, cópia e revisão', async ({page,context}) => {
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.goto(caminho);
  const servico=page.locator('#servico'), objetivo=page.locator('#objetivo');
  await page.getByRole('button',{name:'Gerar resumo'}).focus();
  await page.keyboard.press('Enter');
  await expect(servico).toBeFocused();
  await expect(servico).toHaveAttribute('aria-invalid','true');
  await expect(page.locator('#objetivo-erro')).toBeVisible();
  await page.getByRole('link',{name:'Pedir orçamento de automação de processos'}).focus();
  await page.keyboard.press('Enter');
  await expect(servico).toHaveValue('automacao');
  await expect(objetivo).toBeFocused();
  await page.keyboard.insertText('  Automatizar relatórios <teste>  ');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button',{name:'Gerar resumo'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#resumo')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('#copia-status')).toContainText('Resumo copiado');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Automatizar relatórios <teste>');
  await objetivo.fill('Novo objetivo');
  await expect(page.locator('#resultado')).toBeHidden();
  await page.reload();
  await expect(objetivo).toHaveValue('');
});

test('PWA sob /costa-tech/: manifesto, instalação no Chromium e resumo offline',async ({page,context}) => {
  const resposta = await page.request.get(caminho+'app.webmanifest');
  expect(resposta.ok()).toBeTruthy();
  const manifesto = await resposta.json();
  expect(manifesto.display).toBe('standalone');
  for (const icon of manifesto.icons) {
    const response = await page.request.get(new URL(icon.src,resposta.url()).href);
    expect(response.ok()).toBeTruthy();
    const image=await response.body();
    expect(image.readUInt32BE(16)+'x'+image.readUInt32BE(20)).toBe(icon.sizes);
  }
  await page.goto(caminho);
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  const cdp = await context.newCDPSession(page);
  const {installabilityErrors} = await cdp.send('Page.getInstallabilityErrors');
  expect(installabilityErrors).toEqual([]);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#rede')).toBeVisible();
  await page.locator('#servico').selectOption('software');
  await page.locator('#objetivo').fill('Construir um sistema simples.');
  await page.getByRole('button',{name:'Gerar resumo'}).click();
  await expect(page.locator('#resumo')).toHaveValue(/Construir um sistema simples/);
});

test('GA4 não carrega na prévia',async ({page}) => {
  await page.goto(caminho);
  await page.locator('#privacidade summary').click();
  await expect(page.locator('#preview-metricas')).toBeVisible();
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);
});

test('no domínio final, consentimento controla a tag sem enviar tráfego de teste',async ({browser,request}) => {
  const context=await browser.newContext({serviceWorkers:'block'});
  try {
    await context.route('https://www.googletagmanager.com/**',route=>route.fulfill({contentType:'text/javascript',body:''}));
    await context.route('https://aloisiocosta-professor.github.io/costa-tech/**',async route=>{
      const path = new URL(route.request().url()).pathname;
      const response=await request.get('http://127.0.0.1:4173'+path);
      await route.fulfill({response});
    });
    const page=await context.newPage();
    await page.goto('https://aloisiocosta-professor.github.io/costa-tech/');
    const tag=page.locator('script[src*="googletagmanager"]');
    await expect(tag).toHaveCount(0);
    await page.getByRole('button',{name:'Recusar métricas'}).click();
    await expect(tag).toHaveCount(0);
    await page.locator('#privacidade summary').click();
    await page.getByRole('button',{name:'Alterar preferência de métricas'}).click();
    await page.getByRole('button',{name:'Aceitar métricas'}).click();
    await expect(tag).toHaveCount(1);
    await page.getByRole('button',{name:'Alterar preferência de métricas'}).click();
    await page.getByRole('button',{name:'Recusar métricas'}).click();
    await expect(tag).toHaveCount(0);
  } finally { await context.close(); }
});
