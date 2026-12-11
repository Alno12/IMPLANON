# Histórico de versões

Horários de Brasília. A versão em uso aparece no topo do app.

## 1.11.0 — 11/12/2026 16:49
- Páginas numeradas no canto inferior direito (o termo novo veio sem numeração): 1 a 6 no termo; a ficha avulsa sai com o número 6, o mesmo que tem dentro do termo.

## 1.10.0 — 11/12/2026 16:45
- Termo novo da Secretaria, com duração de 5 anos (páginas 1 a 3 diziam 3 anos).
- Página 6 reposicionada para o layout novo: critérios de inclusão, antecedentes, DUM, teste, retorno, dados do implante, médico e CRM.
- "X" dos critérios de inclusão um pouco menor e na altura do texto, sem encostar no parêntese.

## 1.9.0 — 06/12/2026 23:06
Revisão geral do código.
- Computador: a coluna da direita (Elegibilidade, Nota e Receita) tem rolagem própria e não passa mais da tela nem fica atrás do rodapé.
- Celular: a página reserva a altura real do rodapé, que não cobre mais o fim da página.
- Datas no futuro (erro de digitação) geram alerta e não servem mais para excluir gravidez. Vale para última dose do método, DUM, nascimento, parto/aborto e data do teste. Fim do "há -0,0 semanas" de manhã.
- Método de apoio (21 dias) passa a ser orientado sempre que a paciente não estiver protegida no dia (AMPD na janela, injetável mensal recente ou LAM), mesmo com teste de gravidez negativo ou critérios clínicos.
- "Nega" nas comorbidades também desmarca os critérios automáticos da ficha (HIV, doença crônica grave).
- Nome do médico e da unidade são exibidos como texto puro (o que for digitado nunca vira código da página).
- PDF: a nova aba abre já no clique, para não ser bloqueada no Safari e no app do iPhone.
- Data da inserção se atualiza se o app ficar aberto de um dia para o outro.
- Modo offline: com internet lenta, após 4 s usa a cópia salva.
- Retorno agendado antes da data de inserção gera alerta.
- Testes automáticos (`testes/rodar.js`), rodados pelo GitHub a cada envio.
- Limpeza de código sem uso.

## 1.8.0 — 02/12/2026 16:12
- Ao gerar, o PDF é salvo automaticamente na pasta de downloads e também aberto em nova aba.
- Nome do arquivo: "IMPLANON - TERMO DE ESCLARECIMENTO - NOME DA PACIENTE - DD-MM-AAAA.pdf" e "IMPLANON - FICHA DE INSERCAO - NOME - DD-MM-AAAA.pdf" (sem acentos e com hífen na data, porque "/" não é permitido em nome de arquivo).
- O título interno do PDF segue o mesmo nome.

## 1.7.0 — 02/12/2026 15:17
- Lista de laboratórios do β-hCG (HEMOLAB, PRO ANALISE, BIOLAB, BIOCENTER, SÃO FRANCISCO, LAB NS FATIMA, LAB SAO PAULO, OUTROS com campo para digitar).
- Método de apoio vem preenchido com "Preservativo ou abstinência por 21 dias" (editável).
- Estabelecimento de inserção vem da unidade escolhida no topo e acompanha a troca de unidade; se for editado à mão, a edição é mantida.
- Busca ativa em card próprio; o endereço ficou na identificação.

## 1.6.0 — 02/12/2026 14:58
- "Colar cabeçalho" reduzido a duas linhas, com o botão "Preencher" ao lado.
- Representante legal recolhido (clique para abrir). Ao informar nascimento de menor de 18, pergunta se quer incluir representante.
- Identificação e contato mais compacto; idade ao lado do rótulo "Nascimento".
- Antecedentes obstétricos (G, PN, C, A e último parto/aborto) em uma linha, nas duas abas.
- Comorbidades alinhadas; "Antecedente de trombose" virou "Trombose prévia (TVP/TEP)"; alergias e medicamentos lado a lado.
- "Situação atual" virou "Está menstruando?" (Sim / Não, está amamentando / Não, pelo método atual).

## 1.5.0 — 02/12/2026 14:31
- Rodapé fixo com "Gerar PDF", "Copiar nota" e "Nova consulta" (o gerar e o copiar seguem a aba aberta).
- Nada bloqueia o PDF: uma janela lista o que falta (inclusive conflito de médico/CRM) e pede confirmação.
- "Nova consulta" apaga as duas abas, menos médico e unidade; "Limpar tudo" apaga também médico e unidade.
- Datas não ficam mais cortadas; botão "Hoje" menor e passa para baixo quando falta espaço.
- Consulta: critério "Teste rápido de gravidez negativo"; método de apoio de 21 dias.
- Inserção: caixas de marcar para teste de gravidez, tipo, resultado e braço; campo "Laboratório" do β-hCG; método de apoio em texto livre.
- Nota de procedimento: sem critérios de inclusão, retorno e assinatura; com o laboratório; curativo e faixa retirados em 24 h; apoio por 21 dias (escolha do serviço).

## 1.4.0 — 02/12/2026 13:18
- Barra "Unidade / Médico" no topo (mesmas regras do app de LME): USF Jardim Zeballos e USF Vila Alta; Dr. Alno e Dra. Patricia, ou "Outro (digitar)".
  - Nome, CRM e UF sempre do mesmo médico; CRM de um médico cadastrado com o nome de outro bloqueia o PDF.
  - Médico e unidade ficam salvos no navegador (nenhum dado de paciente é salvo).
- Termo em branco novo (sem nome/CRM impressos): nome e CRM do médico escolhido saem na pág. 4 e na pág. 6.
- Estabelecimento da pág. 6 e da nota de procedimento vem da unidade escolhida (pode ser trocado na aba Inserção).
- Campo "Colar cabeçalho do prontuário" já aberto.
- Comorbidades: "Nenhuma" virou "Nega".
- Parentesco do representante legal, impresso entre parênteses ao lado do nome (pág. 5).

## 1.3.0 — 02/12/2026 11:05
- Colar cabeçalho não preenche mais telefone nem representante legal (preenchimento manual).
- Enter passa para o próximo campo nos antecedentes obstétricos (G → PN → C → A → data do parto), nas duas abas.
- "Situação atual" começa em branco.
- Design mais compacto: menos espaçamento, campos mais baixos.
- Elegibilidade: contraindicações não confirmadas agrupadas num único alerta.
- Nome do representante legal desencostado do rótulo na pág. 5.

## 1.2.0 — 02/12/2026 09:53
- Botão "Limpar tudo" (pede confirmação) para as duas abas.
- Bloco "Receita" com botão de copiar em cada linha.
- Campo "Colar cabeçalho do prontuário": preenche nome, nascimento, DDD, telefone, endereço e sugere o representante legal (menor de 18).
- Idade calculada pela data de nascimento, com alertas para menores de 18 e de 14 anos.
- Campo de representante legal, impresso na pág. 5 do termo.
- Termo e página 6 gerados como PDF editável (todos os campos podem ser alterados no leitor de PDF).
- Marcações "X" centralizadas nos parênteses.
- Aviso antes de gerar o termo quando faltam nome, nascimento, contato ou representante legal.
- Botão "Hoje" nos campos de data.
- Antecedentes obstétricos começam em branco.
- Novo texto da nota da consulta.
- Abas com endereço próprio (#consulta e #insercao).
- Instalável como aplicativo (Chrome no computador, Android e iPhone) e funciona offline.
- Visual revisado, inclusive no celular.

## 1.1.0 — 24/11/2026
- Abas separadas para consulta e dia da inserção.
- Nota de procedimento e impressão só da página 6.

## 1.0.0 — 24/11/2026
- Primeira versão: elegibilidade, contraindicações, nota da consulta e termo em PDF.
