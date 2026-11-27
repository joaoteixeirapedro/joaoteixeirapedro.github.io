# Publicação e entrega final

Publicação confirmada em **27/11/2026**, America/Sao_Paulo.

## Estado final da publicação

**Portfólio público e funcional no GitHub Pages.** A conta joaoteixeirapedro foi confirmada pela integração e pelo proprietário exibido no navegador. O nome do repositório estava disponível; foi criado vazio e público, sem substituir conteúdo anterior ou alterar outros repositórios.

| Item | Estado verificado |
|---|---|
| Site | [https://joaoteixeirapedro.github.io/](https://joaoteixeirapedro.github.io/), HTTP 200 |
| Repositório | [joaoteixeirapedro/joaoteixeirapedro.github.io](https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io), público |
| Branch | main; local acompanha origin/main |
| Pages | Deploy from a branch; main; / (root) |
| HTTPS | Obrigatório no domínio padrão; HTTP redirecionou para HTTPS |
| Implantação inicial | [pages build and deployment #1](https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io/actions/runs/46026395784), Success, commit 37e2634 |
| Histórico | Commit inicial consolidado; atualização final de documentação em commit separado |
| Domínio personalizado / DNS | Não configurados |

GitHub ativou a publicação por branch ao receber main no repositório pessoal. A configuração e o HTTPS foram inspecionados em Settings → Pages. Nenhum workflow personalizado foi criado. O workflow gerenciado apresentou aviso sobre Node.js 20 de actions/upload-artifact@v4, executado com Node.js 24; build e deploy terminaram com sucesso. Esse aviso pertence à infraestrutura gerenciada do Pages, sem mudança especulativa na aplicação.

## Arquivos e Git

Arquitetura: index.html; css/ com identidade e responsividade; js/ com interações e traduções; images/; assets/ com currículo público, WOFF2 e licenças OFL; docs/; tools/ opcionais. [Árvore completa](../README.md#arquitetura).

Criados na etapa 5: .nojekyll, .gitattributes, robots.txt, sitemap.xml, docs/academic-delivery.md e este registro. Atualizados index.html (SEO), README.md, AGENTS.md e quality-audit.md. CSS, JavaScript, conteúdo profissional e recursos visuais foram preservados nesta etapa.

Canonical, og:url e og:image usam o domínio publicado, com retrato real, dimensões e alt; card de compartilhamento configurado. Robots permite indexação e indica sitemap XML de uma única URL. Sem lastmod inventado, rotas de idiomas, hreflang fictício ou build obrigatório.

Git já existia, sem commits ou remotes. Main foi configurada com identidade somente local e endereço noreply da conta confirmada. Origin: `https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io.git`. O commit inicial [37e2634](https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io/commit/37e2634f312f2ab2e70a62dbf588dc9a456990fa), `feat: prepare responsive bilingual portfolio for GitHub Pages`, contém os 31 arquivos revisados. O segundo commit documenta a publicação e os testes efetivos. Sem force push, reescrita de histórico ou operações em repositórios não relacionados.

## Validação local e privacidade antes do envio

Reexecutados quality-check com html-validate completo (zero erros/avisos), testes de traduções e navegação e sintaxe dos dois scripts. Confirmados 148 chaves por idioma, 139 alvos estáticos, 46 IDs, seis projetos e 12 arquivos referenciados pelo site.

Chrome/Chromium integrado: 320, 390, 768, 1024 e 1440px, PT/EN, sem overflow nos dez estados. Menu, filtros, persistência, metadados, clipboard com feedback, ano e fallback sem scripts funcionais. Console observado sem erros/avisos. A auditoria aprofundada anterior permanece em [quality-audit.md](quality-audit.md).

Foram inspecionados os 31 arquivos do índice, inclusive documentos e ferramentas: sem telefone pessoal, padrões conhecidos de credenciais, caminhos absolutos locais, originais ou materiais temporários. PDF público reaberto: uma página, um stream decodificado, zero anexos; telefone ausente de texto, metadados, objetos e stream. Imagens WebP sem EXIF/XMP. Originais preservados. Licenças OFL mantidas; o único aviso de whitespace pertence ao texto original da licença Inter e foi preservado.

.gitattributes marca PDF, WebP e WOFF2 como binários, impedindo conversão de finais de linha. Os binários preparados corresponderam byte a byte aos arquivos revisados. O PDF de produção tem o mesmo SHA-256 da cópia revisada: `1ad306313bf4d23b069d9e812bfe9f2b99447039ab8573ce29c35cdd271c6732`.

Tmp, pacotes, cache, logs, fixtures geradas, capturas de auditoria e originais ficaram fora do commit. Arquivos de documentação e ferramentas presentes em main são públicos; todos foram revisados. Não foram exibidas ou armazenadas credenciais. O login foi feito pelo usuário no mecanismo oficial; Git usou a autenticação disponível no ambiente.

## Testes em produção

| Verificação | Resultado observado |
|---|---|
| HTTPS e redirecionamento HTTP | 200 em HTTPS; HTTP redirecionou ao domínio HTTPS |
| Recursos | 14 URLs públicas, incluindo HTML, CSS, JS, imagens, favicon, fontes, PDF, robots e sitemap: 200 e conteúdo correspondente aos arquivos revisados |
| SEO | Canonical, Open Graph, título, descrição, robots e sitemap conferidos; metadados acompanham PT/EN |
| Conteúdo | Retrato, seis projetos, Kurio destacado, experiência, formação, contato e footer disponíveis |
| Idiomas | Alternância PT/EN; inglês preservado após reload; currículo identificado como português em EN |
| Filtros | all=6, web=2, software-ux=1, tools=1, studies-ai=2; aria-pressed e status coerentes |
| Menu móvel | Abre; Tab entra em About; Escape fecha e restaura foco; navegação fecha e foca Contato |
| Navegação ativa | Contato ativo ao navegar; nenhum link ativo após retornar ao hero |
| Clipboard | Promise resolveu e feedback de sucesso observado em PT/EN; leitura pela ferramenta retornou vazio, conteúdo copiado não confirmado em produção |
| Currículo | HTTP 200, hash igual à cópia revisada e download pelo navegador concluído |
| Ano | 2026 |
| Imagens e fontes | Três imagens com naturalWidth correto; Inter e JetBrains Mono carregadas |
| Responsividade | 320, 390, 768, 1024 e 1440 CSS pixels, PT/EN: dez estados sem overflow observado; menu aberto em 390px sem overflow |
| Console | Sem erros ou avisos nos estados observados |
| Links externos | Sete responderam 200; LinkedIn retornou 999, inconclusivo e preservado |

Esses testes foram realizados no Chrome/Chromium disponível, sem alegar cobertura de Firefox/Safari, dispositivos físicos, leitores de tela ou zoom nativo. Sem JavaScript foi revalidado localmente antes do envio; não foi desligado o motor JavaScript globalmente em produção.

## Lighthouse na URL pública

Lighthouse 13.6.0, Chrome headless 158, perfis temporários novos, sem alterações no conteúdo público. Desktop usa preset desktop; mobile usa emulação e throttling padrão simulado. O idioma inicial português foi efetivamente usado. Execuções de 27/11/2026, cerca de 12:35–12:37 no fuso America/Sao_Paulo, conforme fetchTime dos relatórios.

| Perfil de produção | Performance | Accessibility | Best Practices | SEO | LCP (s) | CLS | FCP (s) | TBT (ms) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop PT | 100 | 100 | 100 | 100 | 0,569 | 0,0323 | 0,489 | 0 |
| Mobile PT | 99 | 100 | 100 | 100 | 1,179 | 0,0283 | 1,179 | 97 |

Sem runtimeError ou runWarnings nessas execuções. São amostras de laboratório sobre a URL de produção, sem dados de usuários reais ou garantia de Core Web Vitals contínuos. A variação móvel registrada localmente continua relevante; não se conclui desempenho permanente a partir de uma amostra. Pontuações não certificam conformidade integral WCAG.

Lighthouse EN não foi executado em produção: a CLI utilizada iniciou perfis novos no idioma padrão e não foi configurada para preservar a preferência EN. O inglês foi testado funcionalmente no navegador, sem reutilizar pontuações locais como resultados públicos. [Medições locais da etapa 4](quality-audit.md#desempenho-de-laboratório).

## Evidências e manutenção

Artefatos extensos ficam em tmp/production/, ignorado: relatórios Lighthouse JSON/HTML desktop/mobile PT, http-results.json e capturas desktop-pt.jpg e menu-en.jpg. Não são recursos do site. Ferramentas e comandos opcionais estão no README e no relatório de qualidade. Não há dependências para visitar ou publicar o portfólio.

Para atualizar, revisar conteúdo e privacidade, executar os testes, inspecionar git diff e os arquivos selecionados e então:

```sh
git add -- arquivos-revisados
git commit -m "docs: describe the verified change"
git push origin main
```

Usar caminhos reais no lugar de arquivos-revisados e mensagem coerente com a alteração. Não usar force push. Conferir a nova implantação em Actions e a URL HTTPS. A configuração continua [Deploy from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), main, raiz. Não recriar o repositório nem alterar DNS.

## Pendências

- **Impeditivas:** nenhuma conhecida após os testes executados.
- **Melhorias opcionais:** acompanhar LCP e cache na hospedagem; ampliar cobertura de navegadores e acessibilidade manual.
- **Materiais futuros:** currículo inglês, capturas reais de quatro projetos e referência CCU de maior resolução; placeholders continuam identificados.
- **Inconclusivas ou não executadas:** LinkedIn 999; conteúdo efetivo do clipboard em produção; Lighthouse EN em produção; Firefox/Safari, leitor de tela, zoom nativo e dispositivos físicos.
- **Arquitetura:** idiomas compartilham URL; indexação independente de EN não é garantida.

[Entrega acadêmica](academic-delivery.md) · [Documentação técnica](../README.md) · [Auditoria](quality-audit.md).
