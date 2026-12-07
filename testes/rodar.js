// Testes automáticos do app (Playwright + Chromium). Só dados FICTÍCIOS — nunca dados reais de paciente.
// Uso: node testes/rodar.js
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const RAIZ = path.join(__dirname, "..");
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".pdf": "application/pdf", ".png": "image/png", ".webmanifest": "application/manifest+json" };

const servidor = http.createServer((req, res) => {
  let f = decodeURIComponent(req.url.split("?")[0]); if (f === "/") f = "/index.html";
  const arq = path.join(RAIZ, path.normalize(f));
  if (!arq.startsWith(RAIZ) || !fs.existsSync(arq)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TIPOS[path.extname(arq)] || "application/octet-stream" });
  fs.createReadStream(arq).pipe(res);
});

let falhas = 0, total = 0;
function ok(cond, nome, extra = "") { total++; if (cond) console.log("  ok   " + nome); else { falhas++; console.log("  FALHA " + nome + (extra ? " -> " + extra : "")); } }
const hoje = () => new Date().toLocaleDateString("sv-SE");
const emDias = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString("sv-SE"); };

async function novaPagina(b, url, vp = { width: 1280, height: 900 }) {
  const ctx = await b.newContext({ viewport: vp, acceptDownloads: true });
  const p = await ctx.newPage(); p.erros = [];
  p.on("pageerror", e => p.erros.push(e.message));
  p.on("dialog", d => d.accept());
  await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await p.goto(url); return p;
}
// lê os campos de um PDF gerado pelo app: { prefixo: [valores] }
const camposPDF = (p, fn, args = []) => p.evaluate(async ([fn, args]) => {
  const bytes = await window[fn](...args);
  const doc = await PDFLib.PDFDocument.load(bytes), out = {};
  doc.getForm().getFields().forEach(f => { const k = f.getName().replace(/_\d+$/, ""); (out[k] = out[k] || []).push(f.getText() || ""); });
  return { campos: out, paginas: doc.getPageCount() };
}, [fn, args]);

(async () => {
  await new Promise(r => servidor.listen(0, r));
  const URL = `http://localhost:${servidor.address().port}/`;
  const b = await chromium.launch();

  console.log("Carregamento");
  let p = await novaPagina(b, URL);
  ok(/^v\d+\.\d+\.\d+ · \d{2}\/\d{2}\/\d{4} \d{2}:\d{2}$/.test(await p.textContent("#ver")), "versão com data e hora");
  ok(p.erros.length === 0, "sem erros de JavaScript", p.erros.join("; "));

  console.log("Cabeçalho do prontuário (fictício)");
  await p.fill("#cabecalho", "Usuário Serviço:\n123456 MARIA TESTE DA SILVA\nData de nascimento / Idade:\n10/03/1995 31 anos\nTelefone:\n(44) 99999-0000\nEndereço:\nRUA FICTICIA, 100 - CENTRO / GUAIRA - PR - 85980-000 - ACS FULANA");
  await p.click("#preencherCab");
  ok(await p.inputValue("#nome") === "MARIA TESTE DA SILVA", "nome sem o código");
  ok(await p.inputValue("#nasc") === "1995-03-10", "nascimento");
  ok(/CEP 85980-000$/.test(await p.inputValue("#end")) && !/ACS/.test(await p.inputValue("#end")), "endereço sem ACS e com CEP");
  ok(await p.inputValue("#tel") === "", "telefone não é puxado do cabeçalho");

  console.log("Exclusão de gravidez e método de apoio");
  await p.check("#cm_0"); await p.click("#semCI"); // sem pendências, para a conduta sair completa
  await p.fill("#mac", "Injetável trimestral (AMPD)"); await p.click("#macData + .today");
  let nota = await p.textContent("#nota");
  ok(/AMPD há 0,0 semanas/.test(nota), "AMPD hoje = 0,0 semanas (nunca negativo)", nota.match(/AMPD há [^,]*/)?.[0]);
  ok(/sem necessidade de método de apoio/.test(nota), "AMPD na janela dispensa apoio");
  await p.fill("#macData", emDias(-7 * 16)); nota = await p.textContent("#nota");
  ok(/fora da janela/.test(await p.textContent("#alerts")), "AMPD com 16 semanas: fora da janela");
  await p.fill("#macData", emDias(200)); nota = await p.textContent("#nota");
  ok(!/dentro da janela/.test(nota) && /no futuro/.test(await p.textContent("#alerts")), "data futura não exclui gravidez e gera alerta");
  await p.fill("#mac", "Pílula combinada"); await p.fill("#macData", emDias(-10));
  await p.selectOption("#critGrav", "tr"); await p.fill("#hcgData", hoje());
  nota = await p.textContent("#nota");
  ok(/teste rápido de gravidez negativo/.test(nota) && /21 dias após a inserção/.test(nota), "teste negativo + pílula: orienta 21 dias");
  await p.selectOption("#critGrav", "auto"); await p.fill("#mac", "Nenhum");
  await p.selectOption("#ciclo", "lact"); await p.fill("#ppSem", "10"); await p.selectOption("#aleit", "exclusivo");
  nota = await p.textContent("#nota");
  ok(/critérios de LAM/.test(nota) && /sem necessidade de método de apoio/.test(nota), "LAM dispensa apoio");
  await p.fill("#nasc", emDias(30));
  ok(await p.isHidden("#idade") && /nascimento no futuro/.test(await p.textContent("#alerts")), "nascimento futuro: sem idade negativa");
  await p.fill("#nasc", "1995-03-10");

  console.log("Comorbidades e critérios da ficha");
  await p.check("#cm_10"); await p.check("#cm_1");
  ok(await p.isChecked("#in_3") && await p.isChecked("#in_6"), "HIV e HAS marcam critérios");
  await p.check("#cm_0");
  ok(!await p.isChecked("#in_3") && !await p.isChecked("#in_6") && !await p.isChecked("#cm_10"), "Nega desmarca comorbidades e critérios automáticos");
  await p.click("#semCI"); await p.click("#semCI");
  ok(await p.evaluate(() => [...document.querySelectorAll("#checks input")].every(i => i.checked)), "Sem contraindicações marca todos");

  console.log("Médico e unidade");
  await p.selectOption("#selUni", { index: 1 }); await p.selectOption("#selMed", { index: 1 });
  ok(await p.inputValue("#crm") !== "" && await p.inputValue("#ufcrm") !== "", "médico escolhido preenche CRM e UF");
  await p.evaluate(() => document.getElementById("detMed").open = true);
  await p.fill("#medico", '<img src=x onerror="window.__inj=1">'); await p.waitForTimeout(200);
  ok(!(await p.evaluate(() => window.__inj)) && /<img/.test(await p.textContent("#resumoMed")), "texto digitado não vira código");
  await p.selectOption("#selMed", { index: 1 });

  console.log("Termo em PDF");
  let r = await camposPDF(p, "gerarPDF", ["teste"]);
  ok(r.paginas === 6, "termo com 6 páginas", r.paginas);
  ok(r.campos.nome_usuaria?.[0] === "MARIA TESTE DA SILVA", "nome da paciente na pág. 4");
  ok((r.campos.nome_medico?.[0] || "") === await p.inputValue("#medico"), "médico na pág. 4");
  ok((r.campos.criterio || []).filter(v => v === "X").length === 0, "nenhum critério marcado após Nega");
  const [dl, popup] = await Promise.all([p.waitForEvent("download"), p.waitForEvent("popup", { timeout: 5000 }).catch(() => null), p.click("#bGerar")]);
  ok(/^IMPLANON - TERMO DE ESCLARECIMENTO - MARIA TESTE DA SILVA - \d{2}-\d{2}-\d{4}\.pdf$/.test(dl.suggestedFilename()), "nome do arquivo", dl.suggestedFilename());
  ok(!!popup, "PDF aberto em nova aba");

  console.log("Inserção (pág. 6)");
  await p.click("#tabBtnI");
  ok(await p.inputValue("#iNome") === "MARIA TESTE DA SILVA", "nome copiado da consulta");
  ok(await p.inputValue("#iData") === hoje(), "data da inserção = hoje");
  ok(await p.inputValue("#iEstab") === await p.inputValue("#estab"), "estabelecimento vem do topo");
  await p.check('[data-g="iTeste"] input[value="sim"]'); await p.check('[data-g="iTesteTipo"] input[value="β-hCG sérico"]');
  await p.check('[data-g="iTesteRes"] input[value="negativo"]'); await p.check('[data-g="iTesteRes"] input[value="positivo"]');
  ok(!await p.isChecked('[data-g="iTesteRes"] input[value="negativo"]'), "grupo de caixas aceita uma só escolha");
  await p.check('[data-g="iTesteRes"] input[value="negativo"]');
  await p.selectOption("#iLabSel", "BIOLAB"); await p.fill("#iTesteData", hoje());
  await p.check('[data-g="iBraco"] input[value="esquerdo"]'); await p.fill("#iLote", "LOTE123"); await p.fill("#iValidade", emDias(365));
  const iNota = await p.textContent("#iNota");
  ok(/laboratório BIOLAB/.test(iNota) && /21 dias/.test(iNota) && /24 h/.test(iNota), "nota de procedimento com laboratório, apoio e curativo");
  ok(!/CRM/.test(iNota) && !/Critérios de inclusão/.test(iNota), "nota sem assinatura e sem critérios");
  r = await camposPDF(p, "gerarP6", ["teste"]);
  ok(r.paginas === 1 && r.campos.lote?.[0] === "LOTE123", "ficha só com a pág. 6, lote preenchido");
  await p.fill("#iTesteData", emDias(5));
  ok(/teste de gravidez no futuro/.test(await p.textContent("#iAlerts")), "teste com data futura gera alerta");
  ok(p.erros.length === 0, "sem erros de JavaScript no fluxo", p.erros.join("; "));
  await p.context().close();

  console.log("Layout");
  p = await novaPagina(b, URL);
  await p.evaluate(() => window.scrollTo(0, 900)); await p.waitForTimeout(100);
  let m = await p.evaluate(() => { const c = document.querySelector("#tabConsulta .sticky").getBoundingClientRect(); return { fim: c.bottom, barra: document.getElementById("barra").getBoundingClientRect().top }; });
  ok(m.fim <= m.barra + 1, "computador: coluna da direita termina acima do rodapé", JSON.stringify(m));
  ok(await p.evaluate(() => { const s = document.querySelector("#tabConsulta .sticky"); s.scrollTop = 1e5; const r = document.getElementById("rx").getBoundingClientRect(); return r.bottom <= document.getElementById("barra").getBoundingClientRect().top + 1; }), "computador: receita alcançável rolando a coluna");
  await p.context().close();
  for (const w of [390, 360]) {
    p = await novaPagina(b, URL, { width: w, height: 800 });
    m = await p.evaluate(() => ({ barra: document.getElementById("barra").offsetHeight, folga: parseFloat(getComputedStyle(document.body).paddingBottom), largura: document.documentElement.scrollWidth, tela: innerWidth }));
    ok(m.folga >= m.barra, `celular ${w}px: rodapé não cobre o fim da página`, JSON.stringify(m));
    ok(m.largura <= m.tela, `celular ${w}px: sem rolagem horizontal`, JSON.stringify(m));
    await p.context().close();
  }

  await b.close(); servidor.close();
  console.log(`\n${total - falhas}/${total} testes passaram.`);
  process.exit(falhas ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
