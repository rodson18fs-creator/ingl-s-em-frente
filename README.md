# Inglês em Frente • Alfa 0.4

**Projeto editável e independente**, preservando o estilo visual aprovado da Alfa 0.2 e a organização pedagógica evolucionária da 0.3. Não edita o aplicativo anteriormente publicado no ChatGPT Sites.

## Para experimentar
1. Extraia todo o ZIP numa pasta.
2. Abra `index.html` no Microsoft Edge, Chrome ou outro navegador moderno.
3. Vá a **Aprender**, complete as aulas ou importe o seu backup da Alfa 0.3.
4. A nova aula fica disponível após a segunda aula.
5. Em **Meu progresso**, salve uma cópia do progresso com **Exportar**.

## Nesta versão
- A1.1: **Hi, hello e despedidas** (10 etapas).
- A1.1: **Nomes, países e apresentações** (9 etapas).
- A1.1: **Como você está? Conversas que continuam** (10 etapas **novas**), incluindo compreensão, nuances de respostas, escuta, ordenação, atenção ao interlocutor, produção livre, oralidade e missão final.
- Motor de conteúdo reutilizável, separado em `curriculum.js` e `engine.js`, com interface em `index.html` e `styles.css`.
- Registros de tentativas e pistas, progresso por etapa, revisão experimental de 1, 3, 7, 14 e 30 dias e conversação local limitada com Emma.
- Backup JSON da Alfa 0.4 e importação dos backups Alfa 0.3 e Alfa 0.2 (conversão do progresso dos exercícios); código-fonte completo para guardar.
- Campos preparados para indicadores de oralidade, **sem pontuações fictícias**.

## Limitações explicitadas
- Não contém o conjunto de 183 aulas do aplicativo anterior nem os conteúdos ainda planejados para A1–C1.
- O reconhecimento de voz usa recursos do navegador, quando disponíveis, e é apenas transcrição; a avaliação real de **precisão e fluência Azure Speech ainda não está integrada**.
- As respostas abertas são avaliadas por regras simples. Uma resposta correta pode ser rejeitada e uma resposta insuficiente pode passar. Não há análise semântica nem certificação CEFR.
- Emma usa respostas predefinidas, ainda não é uma professora virtual inteligente. Avatares e simulações imersivas permanecem no plano futuro.
- Não há login nem sincronização; dados ficam em `localStorage` (`ief-alpha04`). Limpeza do navegador pode excluir o progresso. Exporte backups.
- O uso do microfone pode depender de permissões, navegador e contexto de segurança. O processamento de reconhecimento de fala pode ser realizado por serviços do fornecedor do navegador, não necessariamente local. A alternativa escrita continua disponível.

## Migrar o progresso
1. Abra a versão anterior no navegador/perfil onde você a estudou.
2. Entre em **Meu progresso** e use **Exportar progresso**.
3. Abra esta Alfa 0.4, entre em **Meu progresso → Importar progresso**.
4. Escolha o arquivo JSON exportado.
5. Confirme a substituição dos dados apenas se estiver correto.

A migração automática por arquivo carrega os registros da Alfa 0.3 e busca mapear as dez etapas da Alfa 0.2. **Não importa o backup do antigo aplicativo V0.4.2.** Guarde sempre ambos os arquivos até conferir os resultados.

## Segurança
A chave de Azure Speech **nunca deve estar no código publicado**. A integração futura precisa de um backend seguro, além de limites de uso e acompanhamento de custos. Evite compartilhar seu backup, pois ele contém respostas e transcrições pessoais.

## Estrutura de arquivos
- `index.html` estrutura e navegação
- `styles.css` identidade visual responsiva
- `curriculum.js` aulas e conteúdos (você pode editar)
- `engine.js` execução das etapas, revisão, conversa guiada e histórico
