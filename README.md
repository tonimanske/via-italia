# Via Italia

Publicado em: https://tonimanske.github.io/via-italia/ (GitHub Pages, branch `main`; cada `git push` atualiza o site em 1 a 2 minutos).

Protótipo responsivo para organizar uma mudança do Brasil para a Itália em três fases, com uma área extra para outros assuntos:

1. Preparação no Brasil.
2. Primeiros passos do cidadão italiano na Itália.
3. Preparação da chegada posterior da família.
4. Outras situações e tarefas personalizadas.

## Executar

Abra `index.html` em um navegador moderno. O app não precisa de servidor, instalação ou dependências.

## O que o protótipo faz

- Mostra uma tela de entrada antes do app. Cada pessoa cria o próprio perfil local (não há acesso de demonstração).
- Faz um questionário inicial sobre cidadania reconhecida/em processo, fundamento (descendência, casamento, judicial etc.), AIRE, destino e familiares.
- Personaliza a jornada e exibe orientações gerais sobre cidadania por casamento, filhos e AIRE, com links oficiais para conferência.
- Exibe dicas práticas, fontes oficiais e progresso por tarefa.
- Explica onde normalmente solicitar certidões, apostilas e traduções; registra o prazo informado pelo prestador, sem presumir um prazo universal.
- Permite registrar documentos confirmados, anexar arquivos e marcar tarefas como "em andamento" ou "concluídas".
- Marca uma tarefa como concluída automaticamente quando todos os documentos cadastrados para ela forem anexados.
- Oferece uma área "Meus arquivos" para localizar, abrir e baixar anexos de todas as etapas.
- Guarda compromissos, lembretes e previsões de recebimento em uma agenda interna.
- Inclui orçamento em formato de tabela, com edição rápida de valor/moeda e status "A pagar" ou "Pago"; reais e euros não são convertidos automaticamente.
- Permite criar tarefas pessoais e assuntos fora da mudança pela área "Outras situações".
- O Assistente oferece orientações rápidas e transforma pendências em tarefas; não usa IA generativa.
- Guarda cada perfil e seus dados em `localStorage`; anexos ficam no IndexedDB local do navegador.

Os requisitos variam conforme Comune, nacionalidade e vínculo familiar. As tarefas são um guia inicial de organização, não uma lista jurídica completa. Confirme documentos, traduções, apostilas, vistos e procedimentos com o Comune, consulado e demais autoridades competentes antes de agir. Links oficiais podem mudar e devem ser verificados periodicamente.

**A entrada e o cadastro são apenas demonstrativos, não segurança real.** Não existe servidor, recuperação de senha, verificação de e-mail ou sincronização. Senhas de cadastro são derivadas localmente, mas os dados e a lógica continuam acessíveis a quem controla o navegador. Não use uma senha reutilizada nem trate a tela de login como proteção de documentos.

Os anexos não são enviados a um servidor e não sincronizam entre dispositivos. Qualquer pessoa com acesso ao mesmo perfil de navegador pode ver os arquivos; não use este protótipo em um dispositivo compartilhado e não guarde nele documentos que não deseja manter sem criptografia. Lembretes aparecem dentro do app; não há notificações quando ele está fechado nem integração externa nesta versão.

As orientações sobre cidadania, AIRE e mudança são gerais, não determinam elegibilidade e não substituem o consulado, Comune, profissional habilitado ou orientação jurídica. Os prazos e custos variam; registre no orçamento as informações dadas pelo cartório, tradutor ou órgão responsável.

## Próximos passos possíveis

- Migrar o login demonstrativo para autenticação e armazenamento seguros em servidor.
- Integrar a agenda ao Google Calendar, Apple Calendar ou Outlook, após definir permissões e proteção dos dados.
- Incluir curadoria e atualização verificável das exigências por Comune.
- Planejar autenticação e armazenamento seguro caso o app passe a guardar documentos ou seja usado em vários dispositivos.
