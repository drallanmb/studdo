// Prova visual do avatar na hero. O painel do navegador embutido nao compoe
// quadros nesta sessao, entao o screenshot sai por aqui.
//
// Tira tres recortes: o painel de conversa em desktop 1x, o mesmo em 2x (onde
// a perda do reencode do next/image apareceria, se aparecesse) e o mobile.

import { mkdirSync, readdirSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

// O playwright nao e dependencia do projeto: ele existe so no cache do npx,
// sob um diretorio de hash que muda a cada instalacao. Procurar e mais estavel
// que fixar o hash, e ESM nao le NODE_PATH -- dai o createRequire.
function acharPlaywright() {
  const cache = join(process.env.LOCALAPPDATA, "npm-cache", "_npx");
  for (const dir of readdirSync(cache)) {
    const alvo = join(cache, dir, "node_modules", "playwright");
    if (existsSync(join(alvo, "index.js"))) return alvo;
  }
  throw new Error("playwright nao encontrado no cache do npx; rode `npx playwright --version`");
}

const { chromium } = createRequire(import.meta.url)(acharPlaywright());

const SAIDA = new URL("./", import.meta.url).pathname.replace(/^\//, "");
mkdirSync(SAIDA, { recursive: true });

const alvos = [
  { nome: "painel-desktop", largura: 1265, altura: 900, dpr: 1 },
  { nome: "painel-desktop-2x", largura: 1265, altura: 900, dpr: 2 },
  { nome: "painel-mobile", largura: 375, altura: 812, dpr: 2 },
];

const navegador = await chromium.launch();

for (const alvo of alvos) {
  const ctx = await navegador.newContext({
    viewport: { width: alvo.largura, height: alvo.altura },
    deviceScaleFactor: alvo.dpr,
  });
  const pagina = await ctx.newPage();
  await pagina.goto("http://localhost:3001/", { waitUntil: "networkidle" });

  const painel = pagina.locator('[data-image-slot="hero-product"]');
  await painel.screenshot({ path: `${SAIDA}${alvo.nome}.png` });

  // Recorte fechado no avatar + balao, com folga para a sombra.
  const selo = pagina.locator('img[src*="tud-icone"]');
  const caixa = await selo.boundingBox();
  await pagina.screenshot({
    path: `${SAIDA}${alvo.nome}-zoom.png`,
    clip: {
      x: caixa.x - 14,
      y: caixa.y - 14,
      width: Math.min(360, alvo.largura - caixa.x + 14),
      height: caixa.height + 34,
    },
  });

  console.log(`${alvo.nome}: avatar ${Math.round(caixa.width)}x${Math.round(caixa.height)} css px @${alvo.dpr}x`);
  await ctx.close();
}

await navegador.close();
