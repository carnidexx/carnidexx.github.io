# CarniDex

Catálogo de plantas carnívoras com fotos e genealogia. Acesse [carnidexx.github.io](https://carnidexx.github.io/) no celular ou computador. Para conhecer a interface sem login, use **Explorar exemplos**.

## Primeiros passos

1. Entre com a mesma conta Google nos dois aparelhos. O CarniDex cria a pasta no primeiro salvamento. Cadastre a primeira planta antes de conectar outro aparelho.
2. Em **Nova planta**, preencha o nome e o código. Adicione fotos, ajuste as datas e use a estrela para escolher a capa. O site grava cópias em JPEG com até 1600 pixels no maior lado.
3. Cadastre os pais antes do híbrido. Para plantas de outros cultivadores, use **Só referência**. A fórmula exibe primeiro a planta mãe e depois a doadora de pólen. Para uma divisão, informe apenas a planta de origem.
4. Em **Genealogia**, toque em uma ficha para consultar os dados. Use **Ver genealogia** para mudar o foco da árvore. A seção **Avós e bisavós** aparece quando há mais gerações cadastradas.
5. Use **Atualizar do Drive** ao trocar de dispositivo. Evite salvar simultaneamente em dois aparelhos. A verificação de versões reduz conflitos, mas não bloqueia os arquivos.

## Recuperação

* Se a sessão expirar, reconecte a mesma conta sem sair da ficha. O rascunho fica em memória enquanto a aba continuar aberta. Em caso de conflito na mesma planta, mantenha o rascunho com outro código ou use a versão do Drive.
* Em **Backup**, baixe o JSON com as fichas, vínculos e fotos. Guarde a cópia em local privado. Para restaurar, selecione o JSON, revise a prévia e confirme. Fichas com o mesmo identificador são preservadas. Um código em uso por outra planta interrompe a importação. Se o processo parar, atualize e importe o arquivo outra vez.
* Imagens ausentes são sinalizadas. Recupere o arquivo na lixeira do Drive e atualize. Uma cópia parcial pode não conter todos os dados. Restaurar não substitui fotos de fichas existentes.
* Excluir uma ficha move o JSON para a lixeira. As fotos continuam no Drive. Evite mover ou renomear arquivos da pasta. Se uma ficha inválida bloquear edições, confira o arquivo indicado no Drive e atualize.
* **Sair** recarrega a página e descarta a sessão local. A autorização pode ser revogada nas configurações da Conta Google.

## Publicação

A hospedagem usa GitHub Pages a partir da raiz de main. Mantenha o mesmo projeto Google Cloud e o cliente web, com a origem JavaScript https://carnidexx.github.io e a permissão drive.file. O arquivo config.js contém somente o ID público do cliente. Nunca publique senhas, tokens, chaves secretas, fotos particulares ou backups.

Os fontes ficam em src. Para gerar app.js em um ambiente de desenvolvimento com React, React DOM, Lucide React e esbuild, execute:

    npx esbuild src/main.tsx --bundle --minify --jsx=automatic --outfile=app.js

Atualize a versão dos recursos no index.html ao publicar. Verifique a demonstração e teste separadamente uma coleção de teste nos dois dispositivos.
