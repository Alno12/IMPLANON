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

## Publicação no Netlify

Add new site → Import an existing project → GitHub → este repositório. Build command e publish directory em branco (raiz). Cada push na branch `main` publica de novo.

## Pendências

- [ ] Botão "Limpar tudo" que apaga as duas abas (consulta e inserção) de uma vez.
- [ ] Bloco "Receita" com um botão de copiar em cada linha, para colar no sistema de atendimento:
  - `Implanon NXT® 68 mg (etonogestrel)`
  - `USO SUBDÉRMICO`
  - `Aplicar 01 implante contraceptivo subdérmico, em dose única, na face interna do braço, por profissional habilitado, conforme técnica recomendada pelo fabricante.`
- [ ] Adolescentes (< 18 anos) — aguardando posição da Secretaria sobre assinatura do responsável:
  - calcular idade pela data de nascimento;
  - seção extra: acompanhante (nome, parentesco), avaliação de capacidade para consentir, idade do parceiro, triagem de violência, sorologias e vacinas (HPV, hepatite B) oferecidas;
  - alertas: < 14 anos → notificação SINAN + Conselho Tutelar; 14–17 com sinais de violência → idem; responsável ausente → checar protocolo municipal;
  - parágrafo na nota sobre sigilo, capacidade e notificações;
  - preencher nome do representante legal na pág. 5 do termo.
