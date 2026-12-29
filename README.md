# CarniDex

Catálogo de plantas carnívoras com fotos e genealogia. Acesse [carnidexx.github.io](https://carnidexx.github.io/) no celular ou computador. Para conhecer a interface sem login, use **Explorar exemplos**.

## Primeiros passos

1. Entre com a mesma conta Google nos dois aparelhos. O CarniDex cria a pasta no primeiro salvamento. Cadastre a primeira planta antes de conectar outro aparelho.
2. Em **Nova planta**, preencha o nome e o código. Adicione fotos, ajuste as datas e use a estrela para escolher a capa. O site grava cópias em JPEG com até 1600 pixels no maior lado.
3. Cadastre os pais antes do híbrido. Para plantas de outros cultivadores, use **Só referência**. A fórmula exibe primeiro a planta mãe e depois a doadora de pólen. Para uma divisão, informe apenas a planta de origem.
4. Em **Genealogia**, toque em uma ficha para consultar os dados. Use **Ver genealogia** para mudar o foco da árvore. A seção **Avós e bisavós** aparece quando há mais gerações cadastradas.
5. Ao salvar, o aplicativo confere a coleção e incorpora mudanças de outras fichas ou de campos diferentes. Se o mesmo campo tiver edições incompatíveis, o rascunho fica aberto para revisão. Evite salvar a mesma ficha simultaneamente em dois aparelhos. A verificação de versões reduz conflitos, mas não bloqueia os arquivos.
6. A coleção também se atualiza ao voltar à aba depois de 15 segundos, se não houver uma janela aberta ou sincronização em andamento. Há uma única opção **Atualizar do Drive** no topo.
7. Na sua coleção e no link público, clique ou toque no fundo escuro para fechar a visualização de uma planta. Durante uma edição, use o X ou Esc para sair.

- **Personalizar** salva o nome, Instagram, TikTok e WhatsApp. Aceita nomes de usuário ou links de perfil. Para WhatsApp, use DDD e número brasileiro, código internacional com + ou link wa.me. Apagar o valor remove o botão.
- **Nova planta** ou **Editar** permite marcar **À venda** sem mudar a situação de cultivo. O filtro funciona com a pesquisa, o tipo e a situação.

## Compartilhar

1. Revise os nomes, os códigos, os contatos e as fotos. O link inclui todas as plantas, inclusive arquivadas. Origem, data de aquisição, observações, e-mail de login, IDs privados e fotos originais nunca compõem os dados da página. O próprio Google pode identificar o proprietário da planilha compartilhada.
2. Escolha **Compartilhar → Publicar e gerar link**. O Drive precisa permitir acesso de leitor por link. A primeira publicação exige uma planta. O aplicativo verifica a permissão e a leitura sem credenciais antes de mostrar o endereço.
3. Copie o endereço do CarniDex. Visitantes podem visualizar, pesquisar, abrir fotos reduzidas com suas datas, navegar pela genealogia e filtrar vendas. Podem repassar o link e guardar cópias. [Abrir a demonstração sem login](https://carnidexx.github.io/catalogo.html#exemplo).
4. Depois de **Salvo no Drive**, você pode continuar editando. A atualização do catálogo público ocorre em segundo plano e agrupa alterações seguidas. O aplicativo reaproveita as fotos já preparadas na aba. Mudanças só em dados privados dispensam um novo envio da cópia da versão 09. Quando o conteúdo público muda, a planilha completa ainda precisa ser enviada. Aguarde **Catálogo público atualizado** antes de fechar a aba. Se algo interromper a atualização, o aplicativo tenta retomá-la ao abrir a coleção novamente. Em caso de falha, use **Tentar novamente** no topo. O salvamento privado é preservado e o link pode exibir a versão anterior. Para retirada imediata de uma informação, desative o link.
5. **Desativar link** revoga o acesso geral da cópia. A planilha fica privada. Uma nova publicação gera outro endereço. Se necessário, restrinja o acesso manualmente a “CarniDex • Catálogo público” no Google Drive. Desconectar o aplicativo não desativa um link.

## Recuperação

* Se a sessão expirar, reconecte a mesma conta sem sair da ficha. O rascunho fica em memória enquanto a aba continuar aberta. Em caso de conflito na mesma planta, mantenha o rascunho com outro código ou use a versão do Drive.
* Em **Backup**, baixe o JSON com as fichas, vínculos e fotos. Guarde a cópia em local privado. Para restaurar, selecione o JSON, revise a prévia e confirme. O backup inclui a disponibilidade de venda. Os contatos, o perfil e o link público ficam fora do backup. Fichas com o mesmo identificador são preservadas. Um código em uso por outra planta interrompe a importação. Se o processo parar, atualize e importe o arquivo outra vez.
* Imagens ausentes são sinalizadas. Recupere o arquivo na lixeira do Drive e atualize. Uma cópia parcial pode não conter todos os dados. Restaurar não substitui fotos de fichas existentes.
* Excluir uma ficha move o JSON para a lixeira. As fotos continuam no Drive. Evite mover ou renomear arquivos da pasta. Se uma ficha inválida bloquear edições, confira o arquivo indicado no Drive e atualize.
* **F5** atualiza a coleção na mesma aba enquanto a autorização do Google estiver válida. Salve a edição antes de recarregar. O navegador precisa permitir o armazenamento de sessão e o IndexedDB. O token e o e-mail ficam criptografados na sessão da aba. O IndexedDB guarda somente uma chave local não exportável. O aplicativo confirma a conta no Drive antes de reabrir as fichas.
* **Sair** apaga a sessão dessa aba e volta à tela de entrada. A autorização pode ser revogada nas configurações da Conta Google.

## Publicação

A hospedagem usa GitHub Pages a partir da raiz de main. Mantenha o mesmo projeto Google Cloud e o cliente web, com a origem JavaScript https://carnidexx.github.io e a permissão drive.file. O arquivo config.js contém somente o ID público do cliente. Nunca publique senhas, tokens, chaves secretas, fotos particulares ou backups.

Os fontes ficam em src. Para gerar app.js em um ambiente de desenvolvimento com React, React DOM, Lucide React e esbuild, execute:

    npx esbuild src/viewer.tsx --bundle --minify --jsx=automatic --outfile=catalogo.js
    npx esbuild src/main.tsx --bundle --minify --jsx=automatic --outfile=app.js

Atualize a versão dos recursos em index.html e catalogo.html ao publicar. Verifique a demonstração e teste separadamente uma coleção de teste nos dois dispositivos.

## Compatibilidade e isolamento

- Não há migração em lote. O aplicativo mantém o cliente OAuth, o escopo drive.file, o marcador de pasta carnidex=v1, os arquivos *.planta.json e as referências fileId dos JPEGs. As fichas antigas sem aVenda são lidas como indisponíveis. Uma edição salva o booleano na ficha correspondente e conserva campos adicionais. Fotos removidas da ficha continuam no Drive.
- O arquivo privado perfil.carnidex.json não tem o sufixo das fichas. Só é gravado ao salvar o perfil. Duplicatas ou dados de perfil inválidos não provocam substituição automática.
- A publicação usa importação CSV do Drive em uma planilha independente no Meu Drive, identificada por uma propriedade privada do app. O único acesso criado é anyone/reader com allowFileDiscovery=false. A aplicação valida propriedade, tipo e permissões antes de atualizar ou revogar o acesso. Nunca divulgue a pasta original.
- O visualizador é compilado à parte. Lê intervalos da planilha via Google Visualization, sem cookies, token, chave de API ou execução de conteúdo recebido. Os blocos são versionados e têm prefixos fixos. Imagens são recodificadas em JPEG de até 640 px. A cópia codificada admite até 2.400 blocos de 32.000 caracteres (cerca de 76 MB) e está sujeita às cotas do Google. Um perfil corporativo pode ter restrições ao compartilhamento.
- Referências técnicas [Conversão de arquivos no Drive](https://developers.google.com/workspace/drive/api/guides/manage-uploads), [Permissões](https://developers.google.com/workspace/drive/api/guides/manage-sharing) e [Acesso de leitura à planilha](https://developers.google.com/chart/interactive/docs/spreadsheets).

Para verificar os dois pacotes fora do Drive, use Node 24 com linkedom e sharp instalados e execute node src/offline.cjs. Os dados e respostas do Google são simulados.
