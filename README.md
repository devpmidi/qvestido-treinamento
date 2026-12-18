# QVestido Academy — v1.0

Portal estático em português (HTML, CSS e JS), responsivo e preparado para Supabase + GitHub Pages.

## 1. Antes de começar

Descompacte este projeto. Há **duas pastas diferentes**:
- `site/`: os arquivos que vão para o GitHub Pages.
- `supabase/`: scripts privados de implantação. **Não envie essa pasta ao repositório público.** Contém o catálogo de rascunhos e templates internos; um repositório/Pages público não protege esses arquivos.

Sem configurar o Supabase, o site abre em modo demonstração somente leitura, usando os conteúdos públicos de exemplo e progresso local. O login administrativo fica desativado. Não é necessário criar conta para visitante.

## 2. Configure o projeto Supabase (uma única vez)

1. Entre em https://supabase.com/dashboard e abra/crie um projeto **dedicado à QVestido Academy** (não use a mesma base da loja). Aguarde ficar pronto.
2. Em **SQL Editor > New query**, abra o arquivo `supabase/01_schema.sql`, copie todo o SQL e clique em **Run**. Execute apenas uma vez. Cria tabelas, permissões RLS, funções, histórico e bucket privado academy.
3. Em outra query, execute `supabase/02_seed.sql`. Importa 6 módulos, 65 aulas em rascunho, 11 templates, 4 procedimentos e 2 checklists. Reexecutar o seed não sobrescreve registros já existentes.
4. Em **Authentication > Users**, adicione um usuário com seu e-mail e senha forte (marque confirmação de e-mail se disponível) e copie seu **User UID**. Não compartilhe a senha.
5. No SQL Editor, abra `supabase/03_admin_exemplo.sql`, substitua o UUID de exemplo pelo UID real e execute. Somente o usuário listado em public.admins possui acesso de administração. A chave publicável não dá direito a administração.
6. Na configuração de Authentication, permita **Anonymous sign-ins** e mantenha o provedor de e-mail/senha habilitado. Desative cadastro público de contas permanentes se possível, sem desativar sign-ins anônimos. Use as opções de proteção contra abuso/rate limit do Auth, e monitore o volume de usuários e eventos. O app usa sign-in anônimo silencioso; se você ativar CAPTCHA, precisa integrar o desafio ao site (não incluído nesta versão).
7. Em **Project Settings > API Keys** (ou Connect), copie a Project URL e a **Publishable key** (ou anon legacy). Edite `site/config.js`:

```js
window.ACADEMY_CONFIG = {
  supabaseUrl: "https://SEU-PROJETO.supabase.co",
  supabaseKey: "SUA_CHAVE_PUBLICAVEL"
};
```

**Nunca use service_role, secret key, senha do banco ou token administrativo no frontend.** Não envie essas credenciais por chat.

8. Confira em Storage se o bucket `academy` existe e continua privado (public = false). Não crie uma política de leitura ampla no bucket. Revise os limites de tamanho de arquivo do projeto.
9. Se desejar, configure a URL pública nas configurações de Authentication > URL Configuration quando souber o endereço final.

## 3. Teste antes de publicar

Abra um terminal na pasta do projeto:
```bash
cd site
python -m http.server 8000
```
No navegador: http://localhost:8000

Caso esteja no Windows e python não funcione, tente `py -m http.server 8000`. Você também pode usar Live Server (VS Code).

- Teste o portal em uma aba anônima: apenas registros publicados e módulos publicados devem aparecer.
- Entre em Administração usando seu e-mail e senha. Se houver mensagem sem permissão, confirme o UID em public.admins.
- Abra Videoaulas: confirme que existem 65 rascunhos. Abra Mensagens rápidas: confirme 11 registros (10 publicados, o repasse interno em rascunho).
- Crie um módulo temporário e um conteúdo de teste. Salve como rascunho e confirme que não aparece na aba visitante; publique e confira se aparece.
- Faça upload de um pequeno PDF de demonstração e associe a uma aula ou ao módulo. Confira se o arquivo abre apenas quando publicado (links assinados já emitidos podem continuar válidos por até duas horas).
- Conclua um checklist no visitante, veja Meu progresso, depois verifique o dashboard administrativo e exporte a planilha.
- Verifique novamente em outro navegador: o progresso do primeiro navegador não será identificado nominalmente nem transferido.
- Exclua os conteúdos de teste. Faça revisão de segurança antes de colocar o portal em produção.

## 4. GitHub Pages

1. Crie um repositório dedicado, por exemplo `qvestido-academy`.
2. Envie **apenas os arquivos de dentro de site/** (index.html, config.js, assets/ e .nojekyll) para a raiz da branch main. Não publique os scripts SQL nem dados internos no GitHub.
3. Em Settings > Pages, escolha Deploy from a branch > main > /(root) > Save.
4. Aguarde a implantação; o GitHub mostrará a URL. Acesse e repita os testes em aba anônima.
5. Depois da configuração inicial, não é necessário editar código para criar aulas, documentos ou templates. Conteúdos são atualizados pelo painel e persistidos no Supabase.

## 5. Rotina de administração

- **Módulos:** criar, editar, publicar/despublicar, definir ordem; um módulo com conteúdos não pode ser excluído antes de mover/excluir os conteúdos.
- **Videoaulas:** encontre o rascunho pelo título ou código; clique Editar; preencha objetivo, ferramentas, pré-requisitos, passos, regras, erros e checklist; faça upload MP4/WebM ou informe link HTTPS. Publique após revisar.
- **Documentos:** crie um registro por arquivo; selecione o módulo e, opcionalmente, a aula relacionada. Faça upload, informe título e publique. PDF/imagem normalmente abre no navegador; DOCX/XLSX pode ser baixado conforme o navegador.
- **Processos:** registre instruções escritas, regras e verificações. Use uma aula relacionada se desejado.
- **Mensagens rápidas:** use [Nome], [Rastreio], [Valor] etc. O portal gera campos automaticamente. Os valores digitados não vão ao banco nem aos relatórios. O template de repasse ao André foi mantido em rascunho por ser interno.
- **Checklists:** um item por linha. O visitante precisa assinalar todos para concluir.
- **Avaliações:** uma pergunta por linha, com separador | e resposta correta numerada a partir de 1. Exemplo: `Qual o sistema? | Sistema A | Sistema B | 1`. Defina nota mínima. São autoavaliações, não provas seguras.
- **Relatórios:** selecione período para eventos, exporte Excel (.xlsx) ou clique Imprimir/PDF e escolha Salvar como PDF. O total atual de progressos não é filtrado pela data, conforme a legenda.
- **Histórico:** mostra as últimas 500 alterações de módulos/conteúdos, registradas por trigger do banco.

### Vídeos e arquivos

A versão usa upload direto padrão do Supabase, recomendado principalmente para arquivos pequenos (até 6 MB para maior confiabilidade). Arquivos maiores dependem dos limites do plano e da conexão. Para videoaulas longas, prefira link de vídeo ou planeje upload retomável (TUS), não incluído nesta v1. YouTube/Drive podem ser incorporados se o compartilhamento permitir; links de terceiros obedecem às permissões do próprio serviço. YouTube não listado não equivale a vídeo privado. O bucket de documentos é privado; o acesso publicado é fornecido por URLs assinadas temporárias.

## 6. Segurança, dados e limitações

O portal é público; qualquer pessoa com acesso à internet pode consultar um conteúdo publicado. Não publique informações pessoais, credenciais, links privados de pedidos reais, planilhas de clientes ou documentos confidenciais. Use dados fictícios nas gravações e revise os procedimentos antes de publicá-los.

A RLS restringe a escrita de conteúdo ao UUID cadastrado em admins, impede a leitura de rascunhos, impede consultar relatórios por visitante e limita o progresso à própria sessão. As tabelas de auditoria e administradores não são editáveis pelo visitante. O projeto usa um bucket privado e permite geração de URL assinada somente para arquivos associados a conteúdo público ou para administradores.

A autenticação anônima não exige nome, e-mail ou senha. A sessão técnica fica no navegador. Apagar dados, sair, mudar de aparelho ou navegador pode perder o vínculo. Os relatórios são estimativas por sessão, não prova de identidade, presença, tempo efetivo assistido ou domínio. Eventos e conclusão são declarados pelo cliente, podendo ser manipulados; respostas de autoavaliações são enviadas ao navegador. Não use estas métricas para avaliações formais individuais. Aberturas de vídeos externos são registradas como sinal de abertura, não reprodução verificada; vídeos diretos atualizam percentual aproximado durante reprodução. Não há sincronização nominal nem certificados.

O progresso e eventos ficam disponíveis apenas quando o Auth anônimo funciona; caso contrário o conteúdo público ainda pode ser lido. O aplicativo não registra os campos preenchidos em mensagens rápidas. IDs técnicos e datas de eventos ficam no banco; estabeleça regras de retenção e informe os visitantes sobre a medição. Monitore abuso e cotas do Supabase. Não confie em esconder menus ou links.

Dependências externas: Supabase JS v2 e SheetJS via CDN; o portal demo funciona sem elas, mas conexão ao banco e exportação Excel exigem carregamento. Para produção, considere hospedar versões fixadas e auditadas dessas dependências. A base real e o deploy não foram configurados, pois o projeto Supabase não foi fornecido. Valide as políticas e fluxos com sua conta antes da produção.

## Referências oficiais

- https://supabase.com/docs/guides/auth/auth-anonymous
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/storage/uploads/standard-uploads
- https://supabase.com/docs/guides/storage/security/access-control
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Validação desta entrega

- Sintaxe JavaScript validada com Node.js.
- Integridade do conteúdo inicial e referências verificadas: 6 módulos, 65 aulas em rascunho, 11 mensagens; arquivos públicos não incluem os rascunhos.
- Inicialização e rotas principais testadas em DOM simulado (`node tests/structure.cjs`).
- O teste completo de navegador está incluído em `tests/smoke.py`, mas não foi executado neste ambiente porque o Chromium instalado não possuía o binário necessário. Para executar em sua máquina: instale Playwright (`pip install playwright`, `playwright install chromium`), inicie o servidor em `site/` na porta 8765 (`python -m http.server 8765`) e rode `python tests/smoke.py` a partir da raiz.
- As consultas, políticas de segurança, upload e autenticação precisam ser validadas no seu projeto Supabase com o roteiro da seção 3. Não foram testadas contra um banco ativo.
