import {defineConfig} from '@playwright/test';
export default defineConfig({
  testDir:'./tests',
  testMatch:'*.spec.mjs',
  use:{
    baseURL:'http://127.0.0.1:4173',
    launchOptions: process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}
  },
  webServer:{
    command:'node tools/servir-previsao.mjs',
    url:'http://127.0.0.1:4173/costa-tech/',
    reuseExistingServer:!process.env.CI
  }
});
