# CarniDex
## Publicar uma vez
1. Entre em https://github.com/new com a conta faananimes. Crie o repositório CarniDex. No plano gratuito, o Pages exige repositório público. Coloque apenas o aplicativo no GitHub. Nunca envie backups ou fotos pessoais para o repositório.
2. Extraia o ZIP e envie os arquivos internos para a raiz da branch main. index.html deve ficar na raiz. Em Settings → Pages, escolha Deploy from a branch, main e / (root). Salve. Endereço previsto https://faananimes.github.io/CarniDex/
3. Em https://console.cloud.google.com/ crie um projeto dedicado e ative https://console.cloud.google.com/apis/library/drive.googleapis.com . Em Google Auth Platform configure Branding, Audience (External) e Data Access com https://www.googleapis.com/auth/drive.file . Em modo de teste adicione os e-mails autorizados como usuários de teste. Para outros usuários, confira os requisitos de publicação do Google e publique o app OAuth quando estiver pronto.
4. Em Clients crie um cliente OAuth do tipo Aplicativo da Web. Em Origens JavaScript autorizadas cadastre https://faananimes.github.io sem barra final nem caminho. Se mudar a conta ou domínio, use a origem real exibida pelo Pages. Só hospede sites confiáveis nessa mesma origem.
5. Edite config.js no GitHub e coloque entre as aspas o ID de cliente público terminado em .apps.googleusercontent.com. Nunca coloque segredo, senha ou token. Aguarde a atualização do Pages.
## Usar
Abra o link no Chrome ou Safari e autorize o Drive. O primeiro salvamento cria a pasta CarniDex. O aplicativo grava um JSON por planta e JPEGs de até 1600 px no maior lado. Faça o primeiro cadastro em um dispositivo antes de conectar o segundo. Use a mesma conta e o mesmo projeto OAuth. Atualize do Drive antes de editar se usou outro aparelho. Evite edições simultâneas. A verificação de versão não é um bloqueio. Se a sessão vencer, copie anotações pendentes e entre novamente. Sair recarrega a página e descarta o token local. Não revoga a permissão da conta Google.
Cada pessoa usa a sua própria conta. Mantenha a pasta privada. Não altere os nomes dos arquivos nem os mova. Fotos retiradas da ficha continuam na pasta. O botão Backup gera um JSON local. Esta versão não importa o catálogo anterior. Mantenha o original e seu backup. A abertura carrega todas as fotos e pode demorar em coleções grandes.
## Teste antes de usar
Cadastre uma planta com foto no celular. No PC, entre com a mesma conta e confira a foto. Edite a ficha e use Atualizar do Drive no celular. Confirme que uma segunda conta autorizada abre uma coleção separada.
## Desenvolvimento
app.js já está compilado. Para recompilar, instale react, react-dom, lucide-react e esbuild via npm e rode npx esbuild src/main.tsx --bundle --minify --jsx=automatic --outfile=app.js
