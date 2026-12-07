# Regras do projeto (app Implante Etonogestrel)

- Trabalhar sempre na branch `dev`. A `main` é o site oficial (Netlify) e só recebe uma versão depois que o médico escrever "aprovo a X.Y.Z".
- Toda mudança: nova `VERSAO`/`DATA_VERSAO` em `index.html` (horário de Brasília: `TZ=America/Sao_Paulo date`), novo `CACHE` em `sw.js`, entrada no topo do `CHANGELOG.md` e pendências do `README.md` atualizadas.
- Rodar `node testes/rodar.js` antes de enviar; os testes também rodam no GitHub Actions. Acrescentar teste para cada bug corrigido.
- Nunca usar dados reais de paciente nos testes nem no repositório.
- Dados da paciente nunca vão para localStorage nem para servidor; só médico e unidade ficam salvos no navegador.
- Nada bloqueia a geração do PDF: o que falta é listado numa confirmação.
- Método de apoio: 21 dias (escolha do médico, manter).
- Texto digitado pelo usuário nunca entra em `innerHTML`.
