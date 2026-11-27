# Publicação e entrega final

Data da preparação: **27/11/2026**, America/Sao_Paulo.

## Estado confirmado

**Entrega parcialmente concluída: preparação local; publicação não confirmada.** A integração GitHub confirmou a identidade joaoteixeirapedro (ID 266186711). A consulta ao repositório pretendido retornou 404. Não há evidência de repositório existente acessível à integração. O navegador direcionou github.com/new para login. Não foi solicitado nem armazenado token ou senha.

O GitHub CLI não estava instalado. A integração disponível não expõe criação de repositórios nem configuração do Pages. A publicação continuará pelo navegador oficial após login; para envio dos arquivos, poderá ser utilizada a integração autorizada ou Git com autenticação oficial. Nenhum repositório alheio ao portfólio será alterado.

| Item | Destino/configuração pretendida | Estado |
|---|---|---|
| Repositório | joaoteixeirapedro/joaoteixeirapedro.github.io, público | Criação pendente |
| Branch | main | Preparação local |
| Pages | Deploy from a branch; main; / (root) | Configuração remota pendente |
| Site | https://joaoteixeirapedro.github.io/ | Disponibilidade e HTTPS não confirmados |
| Implantação | GitHub Pages | Não confirmada |
| Testes de produção | Chrome, PT/EN, recursos e funcionalidades | Não executados; dependem da implantação |
| Lighthouse de produção | Desktop/mobile, PT/EN | Não executado |

## Arquivos e configuração

SEO preparado para o endereço acima: canonical, og:url, retrato existente como og:image com dimensões e alt, card de compartilhamento, robots.txt e sitemap.xml com uma única URL. Não há datas lastmod inventadas, rotas de idiomas, hreflang fictício, domínio personalizado ou DNS. .nojekyll desativa o processamento Jekyll. Caminhos de execução continuam relativos e com nomes conferidos. Dicionários permanecem com 148 chaves por idioma.

Arquivos públicos selecionados: index.html, css/, js/, images/, assets/ com currículo revisado e licenças, README.md, AGENTS.md, .gitignore, .nojekyll, robots.txt, sitemap.xml, documentação e ferramentas auxiliares revisadas. Arquivos em main podem ficar acessíveis pelo Pages mesmo sem link no HTML. tmp/, pacotes, logs, fixtures geradas, originais e materiais privados devem permanecer fora do commit e da publicação.

## Validação local final

Executados novamente: quality-check com html-validate completo (zero erros/avisos), testes do tradutor e da navegação, sintaxe dos dois scripts. Confirmados 148 chaves por idioma, 139 alvos estáticos, 46 IDs, seis projetos e 12 recursos referenciados. Inspeção do PDF público: uma página, um stream decodificado, zero anexos e telefone ausente; três WebP sem EXIF/XMP; sem padrões conhecidos de credenciais no conjunto inspecionado.

Chrome/Chromium integrado: 320, 390, 768, 1024 e 1440px, PT/EN (dez estados), sem overflow horizontal. Alternância de idioma, metadados, persistência após reload, filtro web com dois projetos e seleção preservada entre idiomas, menu móvel aberto/fechado com Escape e foco restaurado, cópia com feedback de sucesso e ano 2026 observados. Sem scripts: português, seis projetos, navegação aberta, currículo e controles dependentes desabilitados. Console observado sem erros ou avisos. Canonical e og:url permaneceram no endereço principal ao trocar idioma.

Esses testes são locais. Não foram executados Lighthouse ou testes de funcionalidade em produção; os resultados da etapa 4 permanecem identificados como laboratório.

Git local: main, origin destinado exclusivamente ao repositório acima e identidade configurada somente neste repositório com o endereço noreply da conta confirmada. Não havia commits ou remotes anteriores. Foi acrescentado .gitattributes para preservar PDF, WebP e WOFF2 como binários e impedir conversão de finais de linha no currículo. O conjunto preparado contém 31 arquivos; tmp permanece ignorado. O commit inicial representa o estado real consolidado, sem histórico artificial das etapas anteriores.

Revisão final do índice: 31 arquivos inspecionados; nenhum telefone pessoal, padrão conhecido de credencial, caminho absoluto local ou material temporário no conjunto. PDF, fontes e imagens no índice correspondem byte a byte às cópias revisadas. Quinze recursos locais, incluindo robots, sitemap e .nojekyll, responderam HTTP 200 com bytes corretos; caminhos conferidos com diferenciação de maiúsculas/minúsculas e sitemap XML válido. O único aviso de whitespace encontrado está na licença Inter original, preservada sem alteração jurídica/editorial.

## Concluir pela interface oficial

1. Entrar no GitHub como joaoteixeirapedro por login oficial. Não compartilhar senha ou token na conversa.
2. Verificar novamente a existência de joaoteixeirapedro.github.io. Se houver conteúdo não relacionado, interromper a substituição e pedir autorização específica.
3. Criar o repositório público com esse nome, sem inicializar README/licença remotos se for enviar o histórico local.
4. Conferir os arquivos selecionados e enviar a branch main. Se usar GitHub CLI instalado/autenticado, conferir identidade com `gh api user --jq .login` e usar os comandos abaixo somente se o remoto estiver ausente/vazio e pertencer à conta correta.

```sh
gh repo create joaoteixeirapedro/joaoteixeirapedro.github.io --public --source=. --remote=origin --push
```

Se o remoto já estiver configurado e correto, usar `git push -u origin main` com autenticação oficial. Não usar force push. Não substituir remotes sem conferência. Se o repositório tiver conteúdo relacionado, buscar e comparar o histórico antes de integrar.

5. Em Settings → Pages, escolher **Deploy from a branch**, branch **main**, pasta **/(root)** e Save. Seguir a [documentação oficial](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Não criar workflow personalizado.
6. Consultar a implantação e abrir o endereço HTTPS. Push bem-sucedido, isoladamente, não comprova publicação.
7. Conferir os recursos e o PDF, menu, filtros, clipboard, idiomas, persistência, ano, navegação e console. Testar PT/EN em 320, 390, 768, 1024 e 1440px. Conferir canonical, Open Graph, robots e sitemap.
8. Executar Lighthouse de produção quando possível, registrando idioma efetivamente selecionado. Não usar os números locais como resultados públicos.
9. Atualizar README, academic-delivery e este registro com URL, implantação, data e testes realmente confirmados. Criar commit de documentação, enviar e verificar a nova implantação.

## Limitações conhecidas

Impedimento atual: ausência de sessão autenticada no navegador para criar/configurar o repositório. Materiais futuros: currículo inglês, capturas reais de quatro projetos e referência CCU de maior resolução. Verificações inconclusivas: LinkedIn (999), Firefox/Safari, leitor de tela real, zoom nativo e dispositivos físicos. Melhoria opcional: acompanhar LCP móvel na hospedagem real. Essas pendências de conteúdo e cobertura não impedem publicação se não surgirem problemas críticos.

Os resultados locais e o alcance dos testes estão em [quality-audit.md](quality-audit.md). Nenhuma pontuação automatizada é apresentada como certificação integral de acessibilidade.
