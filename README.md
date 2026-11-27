# Portfólio — João Pedro Teixeira

Portfólio profissional pessoal de um estudante de Engenharia de Software da UDF, em Brasília, voltado a oportunidades de estágio. Projeto final da disciplina de Desenvolvimento Front-End.

**Publicado em 27/11/2026:** [abrir o portfólio](https://joaoteixeirapedro.github.io/) · [repositório público](https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io). GitHub Pages confirmado em main, pasta raiz, com HTTPS obrigatório e implantação bem-sucedida. Consulte [o registro da publicação](docs/publication.md).

## Tecnologias e funcionalidades

HTML5, CSS3, JavaScript vanilla, Git e GitHub, com hospedagem destinada ao GitHub Pages. Sem frameworks, backend, banco de dados, build ou dependências de execução. React e TypeScript aparecem apenas nas competências e nos outros projetos apresentados.

- Internacionalização PT/EN: 148 chaves completas por idioma e persistência em localStorage.
- Menu responsivo, navegação por âncoras e indicação da seção ativa.
- Seis projetos, Kurio em destaque e filtros por categoria.
- Cópia de e-mail com feedback acessível e tratamento de falhas.
- Animações discretas com movimento reduzido e ano automático.
- Progressive enhancement: conteúdo em português, navegação, projetos, contato e currículo disponíveis sem JavaScript; controles dependentes de scripts começam desabilitados.

## Arquitetura

```text
joaoteixeirapedro.github.io/
├── index.html
├── README.md
├── AGENTS.md
├── .gitignore
├── .gitattributes
├── .nojekyll
├── robots.txt
├── sitemap.xml
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   └── translations.js
├── images/
│   ├── profile.webp
│   ├── favicon.svg
│   ├── icons/
│   └── projects/
├── assets/
│   ├── resume-pt.pdf
│   └── fonts/                 # WOFF2 e licenças OFL
├── docs/
│   ├── academic-delivery.md
│   ├── publication.md
│   └── quality-audit.md
└── tools/                     # Testes opcionais de desenvolvimento
```

`index.html` contém conteúdo semântico e fallbacks em português. `style.css` reúne tokens, tipografia e componentes; `responsive.css` contém media queries e movimento reduzido. `main.js` implementa interações; `translations.js` mantém os dicionários, persistência e configuração do currículo. `images/` contém recursos visuais; `assets/`, o PDF público e fontes; `docs/`, documentação técnica e acadêmica; `tools/`, verificações opcionais.

O dicionário usa defer no head. main.js é externo síncrono após o header para preparar o menu antes da renderização de main, evitando deslocamento inicial. As demais funções aguardam DOMContentLoaded. Preserve essa ordem ao editar. Não há CSS ou JavaScript inline.

## Execução local

Na pasta do projeto:

```sh
python -m http.server 8000
```

Abra [localhost:8000](http://localhost:8000/). Encerre com Ctrl+C. O servidor é opcional para a visualização básica do index.html, mas recomendado para reproduzir HTTP e testar APIs. Clipboard depende de permissões e contexto seguro; em caso de falha, o e-mail continua selecionável.

Para obter uma nova cópia:

```sh
git clone https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io.git
cd joaoteixeirapedro.github.io
python -m http.server 8000
```

## Qualidade

Auditoria local de 27/11/2026 com Chrome/Chromium, Lighthouse 13.6.0, axe-core 4.14.1 e html-validate 11.22.1. [Relatório completo](docs/quality-audit.md).

| Perfil local, etapa 4 | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Desktop PT | 100 | 100 | 100 | 100 |
| Desktop EN | 100 | 100 | 100 | 100 |
| Mobile PT | 93 | 100 | 100 | 100 |
| Mobile EN | 99 | 100 | 100 | 100 |

São resultados de laboratório anteriores à publicação, não métricas de produção. LCP mobile variou entre aproximadamente 1,22 e 3,04s; a referência de 2,5s não foi atingida em todas as amostras. HTML com zero erros/avisos e sete auditorias axe sem violações nos estados medidos. Pontuações automatizadas não certificam conformidade integral WCAG.

Na URL pública, em 27/11/2026, Lighthouse mediu Performance **100 desktop / 99 mobile** em português; Accessibility, Best Practices e SEO ficaram em 100 nos dois perfis. LCP foi 0,569s / 1,179s e CLS 0,0323 / 0,0283. São amostras de laboratório sobre produção, sem garantia de desempenho real contínuo. Inglês foi validado funcionalmente em produção; não houve medição Lighthouse EN nesta entrega. [Resultados de produção e limites](docs/publication.md).

Foram testadas 18 larguras entre 320 e 1920 CSS pixels, nos dois idiomas, totalizando 52 estados. Teclado, foco, menu, filtros, persistência, clipboard, fallback sem scripts, recursos e privacidade foram verificados. Firefox/Safari, dispositivos físicos, leitor de tela e zoom nativo permanecem sem validação. file:// foi bloqueado pela ferramenta; a validação efetiva usou HTTP.

Testes opcionais com Node.js:

```sh
node tools/quality-check.cjs
node tools/test-translations.cjs
node tools/test-navigation.cjs
```

Para HTML completo, axe e Lighthouse, instale somente ferramentas de desenvolvimento em tmp:

```sh
pnpm --dir tmp/audit/tools add --ignore-scripts html-validate axe-core lighthouse
node tools/quality-check.cjs --require-html
python tools/audit-server.py
```

Esse servidor escuta apenas em 127.0.0.1. As fixtures estão descritas no relatório. Não adicione axe-runner.js ao HTML normal. Pacotes, capturas, relatórios extensos, cache e logs ficam em tmp/, ignorado. O visitante não precisa instalar ferramentas.

## Conceitos acadêmicos aplicados

| Conceito | Aplicação |
|---|---|
| HTML semântico | Header, nav, main, sections, articles, headings e footer |
| Box model e variáveis CSS | box-sizing, margens, padding, bordas e tokens |
| Flexbox | Header, botões, tags e distribuição dos links nos cards |
| CSS Grid e media queries | Grades mobile first e breakpoints de 768 e 1024px |
| Funções e condicionais | Inicializações independentes e decisões por estado |
| Objetos e arrays | Dicionários, configuração do currículo e coleções de elementos |
| DOM e eventos | Tradução, filtros, menu e estados ARIA |
| localStorage | Preferência de idioma com tratamento de falhas |
| Intersection Observer | Navegação ativa e entradas discretas; fallback sem observer |
| Clipboard API e async/await | Cópia com sucesso somente após conclusão |
| Tratamento de erros | try/catch para storage, clipboard e inicializações |

## Manutenção

Leia AGENTS.md antes de alterar o projeto.

- **Informações pessoais:** atualize o fallback em index.html e os dois dicionários, preservando informações confirmadas, IDs e âncoras. Nunca acrescente o telefone pessoal.
- **Projetos:** crie article com ID único, .project-card, data-category e heading associado. Use imagens reais ou placeholders identificados. Atualize ambos os idiomas e os testes que fixam a quantidade de projetos. Categorias novas exigem botão de filtro com type, aria-pressed e disabled no fallback.
- **Traduções:** use data-i18n em elementos sem filhos e data-i18n-alt/aria-label/title/content para atributos. Preserve parâmetros como {count} nos dois idiomas. Não substitua blocos com innerHTML. Execute os testes e revise ambos os idiomas no navegador.
- **Fotografia:** mantenha o original fora do repositório; converta a cópia para WebP sem metadados sensíveis, preserve proporções e atualize dimensões/alt. Revise também Open Graph se mudar o arquivo.
- **Currículo:** substitua somente assets/resume-pt.pdf por cópia pública revisada. Confira texto, metadados, objetos, streams, anexos e renderização; cobrir um telefone visualmente não basta.
- **Currículo inglês:** adicione somente arquivo real validado; cadastre en no objeto resumes de translations.js com href, download, language e labelSuffix e atualize os labels. Até lá, EN identifica o PDF em português.
- **Publicar atualizações:** revise git diff e os arquivos preparados, execute os testes, crie commit descritivo e envie main sem force push. Depois confira implantação e URL HTTPS. [Procedimento](docs/publication.md).

## Recursos, licenças e privacidade

Retrato fornecido pelo autor, convertido localmente sem IA generativa, com original preservado. Currículo público reconstruído sem telefone e sem importar objetos do PDF privado. Favicon local JP. Fontes [Inter](https://github.com/google/fonts/tree/main/ofl/inter) e [JetBrains Mono](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono), com licenças SIL OFL em assets/fonts/. WOFF2 totaliza 187.168 bytes, com fallbacks e font-display swap.

Kurio usa recorte da [captura E2E real do projeto](https://github.com/joaoteixeirapedro/jungle-nft-marketplace/blob/main/tests/e2e/audit.spec.ts-snapshots/home-chromium-desktop-win32.png). CCU usa recorte de [screen.png](https://github.com/joaoteixeirapedro/Comunidade-Crista-Umbandista.html/blob/main/siteccumodelo2/screen.png), identificado como referência do repositório e limitado a 264px. Suas tecnologias foram confirmadas no código público. Os outros quatro projetos têm representações provisórias identificadas.

O conjunto revisado não contém telefone pessoal, originais, credenciais ou recursos privados. O .gitignore não substitui a revisão antes do commit: arquivos em main podem ficar acessíveis pelo Pages mesmo sem link no HTML.

## Limitações e entrega

Permanecem pendentes currículo inglês, capturas reais de quatro projetos e referência CCU de maior resolução. LinkedIn retornou 999 na auditoria, resultado inconclusivo. As limitações de navegador e desempenho constam no relatório. PT/EN compartilham URL e dependem de JavaScript; a indexação independente do inglês não é garantida. Não existem rotas ou hreflang fictícios.

As cinco etapas foram concluídas: fundação, identidade visual, interatividade, auditoria e publicação com documentação e testes em produção. Ferramentas de IA apoiaram planejamento, implementação, documentação e testes. A apresentação acadêmica exige compreensão e demonstração do código pelo estudante.

## Autor

João Pedro Teixeira — [GitHub](https://github.com/joaoteixeirapedro) · [LinkedIn](https://www.linkedin.com/in/joãopedroteixeira002/).

[Entrega acadêmica](docs/academic-delivery.md) · [Auditoria](docs/quality-audit.md) · [Publicação](docs/publication.md).
