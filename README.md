# Consulta Implante Etonogestrel

App estático para padronizar a consulta pré-inserção do implante de etonogestrel 68 mg (Implanon NXT®):

- avaliação de elegibilidade e contraindicações;
- nota pronta para o prontuário;
- botão **Gerar termo (PDF)**, que preenche o termo da Secretaria de Saúde de Guaíra (`termo.pdf`) no próprio navegador.

Nenhum dado de paciente é enviado a servidor: tudo roda no navegador e some ao fechar a aba.

## Arquivos

- `index.html` — o app.
- `termo.pdf` — termo em branco usado como base.
- `pdf-lib.min.js` — biblioteca pdf-lib 1.17.1 (MIT), usada para preencher o PDF.

## Versões

Cada mudança atualiza `VERSAO` e `DATA_VERSAO` em `index.html`, o nome do cache em `sw.js` e o `CHANGELOG.md`.

## Instalar como aplicativo

- **Chrome (computador ou Android):** abrir o site e clicar no ícone de instalar na barra de endereço (ou menu ⋮ → Instalar app).
- **iPhone (Safari):** botão Compartilhar → Adicionar à Tela de Início.

## Publicação no Netlify

Add new site → Import an existing project → GitHub → este repositório. Build command e publish directory em branco (raiz). Cada push na branch `main` publica de novo.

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
- [ ] Adolescentes (< 18 anos) — aguardando posição da Secretaria sobre assinatura do responsável:
  - calcular idade pela data de nascimento;
  - seção extra: acompanhante (nome, parentesco), avaliação de capacidade para consentir, idade do parceiro, triagem de violência, sorologias e vacinas (HPV, hepatite B) oferecidas;
  - alertas: < 14 anos → notificação SINAN + Conselho Tutelar; 14–17 com sinais de violência → idem; responsável ausente → checar protocolo municipal;
  - parágrafo na nota sobre sigilo, capacidade e notificações;
  - preencher nome do representante legal na pág. 5 do termo.
