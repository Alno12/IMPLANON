# Consulta Implante Etonogestrel

App estático para padronizar a consulta pré-inserção do implante de etonogestrel 68 mg (Implanon NXT®):

- avaliação de elegibilidade e contraindicações;
- nota pronta para o prontuário;
- botão **Gerar termo (PDF)**, que preenche o termo da Secretaria de Saúde de Guaíra (`termo.pdf`) no próprio navegador.

Nenhum dado de paciente é enviado a servidor: tudo roda no navegador e some ao fechar a aba.

## Arquivos

- `index.html` — o app.
- `termo.pdf` — termo em branco usado como base (versão de 5 anos da Secretaria, recebida em 12/2026). Se a Secretaria mudar o termo, as coordenadas dos campos em `index.html` precisam ser medidas de novo.
- `pdf-lib.min.js` — biblioteca pdf-lib 1.17.1 (MIT), usada para preencher o PDF.
- `sw.js`, `manifest.webmanifest`, `icons/` — instalação como aplicativo e uso offline.
- `testes/rodar.js` — testes automáticos (só dados fictícios).

## Versões

Cada mudança atualiza `VERSAO` e `DATA_VERSAO` em `index.html`, o nome do cache em `sw.js` e o `CHANGELOG.md`.

## Testes

Rodam sozinhos no GitHub (aba Actions) a cada envio. Para rodar no computador: `npm install --no-save playwright@1.63.0`, `npx playwright install chromium` e `node testes/rodar.js`. Nunca usar dados reais de paciente nos testes.

## Fluxo de publicação

1. Cada mudança é feita na branch `dev`, com nova versão no `CHANGELOG.md`, e os testes precisam passar.
2. A versão em `dev` pode ser vista em https://dev--etonogestrel.netlify.app/ (exige "Branch deploys" ligado no Netlify).
3. Só depois de "aprovo a X.Y.Z" a versão vai para a `main`, que é o site oficial.

## Instalar como aplicativo

- **Chrome (computador ou Android):** abrir o site e clicar no ícone de instalar na barra de endereço (ou menu ⋮ → Instalar app).
- **iPhone (Safari):** botão Compartilhar → Adicionar à Tela de Início.

## Publicação no Netlify

Add new site → Import an existing project → GitHub → este repositório. Build command e publish directory em branco (raiz). Cada push na branch `main` publica de novo. Para ver a `dev` antes de aprovar: Site configuration → Build & deploy → Branches and deploy contexts → Branch deploys → "Let me add individual branches" → `dev`.

## Pendências

- [x] Botão "Limpar tudo" que apaga as duas abas (consulta e inserção) de uma vez.
- [x] Bloco "Receita" com um botão de copiar em cada linha, para colar no sistema de atendimento:
  - `Implanon NXT® 68 mg (etonogestrel)`
  - `USO SUBDÉRMICO`
  - `Aplicar 01 implante contraceptivo subdérmico, em dose única, na face interna do braço, por profissional habilitado, conforme técnica recomendada pelo fabricante.`
- [x] "Situação atual" (contracepção e ciclo) começar em branco, sem "Menstruando" pré-selecionado.
- [x] Design mais compacto:
  - reduzir espaçamentos, altura dos campos e padding das seções;
  - Elegibilidade: agrupar os "Item não confirmado" num único alerta (lista curta) em vez de um bloco por item;
  - aproveitar melhor a largura (mais campos por linha no computador).
- [x] Campo "Colar cabeçalho do prontuário" já aberto ao carregar a página.
- [x] Comorbidades: trocar a opção "Nenhuma" por "Nega" (na tela e na nota).
- [x] Representante legal: campo de parentesco (ex.: mãe, pai, avó, tutor), impresso entre parênteses ao lado do nome no termo — ex.: "GIOVANA SIQUEIRA (MÃE)".
- [x] Geral:
  - "Limpar tudo" também limpa médico e unidade.
  - "Nova consulta" limpa tudo, menos médico e unidade.
  - Nada bloqueia a geração do PDF: gera em branco ou com o que houver; antes, uma janela lista o que falta e pede confirmação (vale também para o conflito de médico/CRM).
  - Rodapé fixo com "Gerar PDF", "Copiar nota" e "Nova consulta".
  - Campos de data cortados em telas estreitas (ex.: "Última dose / início", "Data" do teste): data inteira visível, botão "Hoje" menor ou abaixo.
  - Critério de exclusão de gravidez (consulta): incluir "Teste rápido negativo".
- [x] Aba Inserção (ficha pág. 6):
  - Campo "Laboratório" onde foi feito o β-hCG.
  - Trocar listas por caixas de marcar: Teste de gravidez (sim/não), Tipo, Resultado e Braço.
  - Método de apoio: campo de texto livre.
- [x] Nota de procedimento:
  - Tirar a linha "Critérios de inclusão", a linha "Retorno agendado" e a assinatura (nome do médico e CRM) do fim.
  - Incluir o laboratório do exame.
  - "retirar a faixa compressiva em 24 h e o curativo em 3 a 5 dias" → "retirar a faixa compressiva e o curativo em 24 h".
  - "Usar preservativo ou abstinência por 7 dias" → "por 21 dias".
- [ ] Adolescentes (< 18 anos) — aguardando posição da Secretaria sobre assinatura do responsável:
  - calcular idade pela data de nascimento;
  - seção extra: acompanhante (nome, parentesco), avaliação de capacidade para consentir, idade do parceiro, triagem de violência, sorologias e vacinas (HPV, hepatite B) oferecidas;
  - alertas: < 14 anos → notificação SINAN + Conselho Tutelar; 14–17 com sinais de violência → idem; responsável ausente → checar protocolo municipal;
  - parágrafo na nota sobre sigilo, capacidade e notificações;
  - preencher nome do representante legal na pág. 5 do termo.
