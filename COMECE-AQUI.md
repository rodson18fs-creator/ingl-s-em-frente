# Inglês em Frente | Estrutura PWA 0.5 (instalação e atualizações)

Este pacote **não contém as aulas nem o código da Alfa 0.4**. Ele acrescenta suporte a instalação como aplicativo e ao mecanismo de atualização da versão que você já possui. **Ainda é necessária publicação em um endereço HTTPS.**

## 1. Preparar sua cópia atual

1. No aplicativo Alfa 0.4 que já existe no seu computador, abra **Meu progresso** e **exporte seu backup JSON**.
2. Faça uma cópia completa da pasta `app` da Alfa 0.4, aquela que contém `index.html`, `styles.css`, `curriculum.js` e `engine.js`.
3. Copie **todos os arquivos deste pacote, inclusive a pasta `icons`**, para dentro daquela pasta `app`.
4. Na pasta `app`, clique duas vezes em `INSTALAR-PWA.cmd`. Esse passo apenas adiciona ao `index.html` as referências ao manifesto e ao inicializador PWA. Ele cria `index.antes-pwa.html` como cópia anterior do HTML.
5. Abra `index.html` para conferir se o conteúdo e o visual continuam corretos. **O PWA não será instalável pelo endereço `file:///`**; a instalação requer a etapa 2.

⚠️ O instalador ajusta somente o arquivo `index.html`. Ele não modifica `engine.js`, `curriculum.js`, `styles.css` nem seus backups. Não é necessário executar o instalador novamente a cada atualização do conteúdo.

## 2. Publicar uma vez e ter um endereço permanente

O caminho sugerido é usar um repositório Git do seu controle com hospedagem HTTPS conectada ao repositório. Uma opção é **Cloudflare Pages** e sua integração oficial com GitHub ou GitLab; outra é GitHub Pages (repositório público em conta gratuita). Os serviços podem mudar funcionalidades, limites e planos ao longo do tempo.

Passos gerais:

1. Crie um repositório GitHub ou GitLab sob uma conta que você controla (sem chaves secretas).
2. Envie o conteúdo da pasta `app` preparada, de forma que `index.html`, `sw.js` e `manifest.webmanifest` fiquem no diretório publicado.
3. Conecte esse repositório a uma hospedagem HTTPS para páginas estáticas, configurando a pasta de saída como a raiz do site publicada. Para um projeto sem compilação, não é necessário comando de build.
4. Acesse o endereço HTTPS publicado e confira o aplicativo em computador e celular.
5. No Edge ou Chrome, use **Instalar aplicativo** quando oferecido ou procure a opção **Instalar** no menu do navegador. A opção varia conforme o navegador.

**Não foi feita nenhuma publicação automática por este pacote.** As credenciais de hospedagem e o link do projeto não foram fornecidos, então você precisará criar a publicação em um serviço próprio. Uma vez publicado, o mesmo endereço poderá ser usado nas próximas versões.

## 3. Como funcionam as futuras atualizações

1. Altere os arquivos `curriculum.js`, `engine.js`, `styles.css` ou outros arquivos da mesma base.
2. **Sempre altere** a constante `CACHE_VERSION` em `sw.js` para um identificador novo (ex.: `ief-core-0.5.1`). Adicione eventuais novos arquivos à lista `SHELL` para disponibilizá-los offline.
3. Envie as alterações ao mesmo repositório.
4. A hospedagem ligada ao repositório publica a nova versão. O navegador baixa o novo service worker e a interface apresenta o botão **Atualizar**, quando a versão nova estiver instalada e pronta.
5. O aluno decide quando atualizar, evitando interromper uma resposta em andamento.

O mecanismo funciona melhor quando todas as versões são publicadas no **mesmo endereço e caminho**. Se mudar a origem (`file:///` para HTTPS, ou entre domínios diferentes), os dados em `localStorage` não migram sozinhos. Use **Exportar** na versão antiga e **Importar** na versão hospedada.

## 4. O que funciona e o que continua pendente

**Preparado neste pacote:** `manifest.webmanifest`; ícones de 192 e 512 px; `sw.js` para cache básico e funcionamento offline dos recursos centrais; `pwa.js` para instalação (onde suportada) e aviso de versão nova; instalador para a Alfa 0.4.

**Ainda não feito:** publicação na internet, URL definitiva, cadastros e sincronização em nuvem, atualização automática sem confirmação, integração Azure Speech segura, instalação do aplicativo na máquina sem HTTPS, testes completos em múltiplos dispositivos. O PWA não transforma o projeto em um executável `.exe`.

**Segurança e privacidade:** nunca publique chaves de Azure, senhas, backups ou dados de alunos no repositório ou hospedagem estática. Neste estágio, os dados do curso ficam no navegador e devem ser exportados com frequência. O acesso offline só funciona depois de o site HTTPS ter carregado os arquivos necessários.

## 5. Como desfazer

Se precisar voltar, use sua pasta copiada antes da migração. No mesmo diretório, você também pode restaurar `index.antes-pwa.html` como `index.html`; remova `pwa.js`, `sw.js` e o manifesto do deploy nas versões posteriores. Se o PWA já tiver sido instalado, remova-o pelas configurações do navegador para evitar cache antigo.

**Criação do ícone:** Visual in this file was generated with Microsoft Copilot.

**Referências técnicas:**
- https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
- https://developers.cloudflare.com/pages/configuration/git-integration/
