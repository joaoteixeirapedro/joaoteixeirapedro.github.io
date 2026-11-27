# Auditoria de qualidade do portfólio

Data: **27/11/2026**, horário de referência America/Sao_Paulo. Escopo: Prompt 4/5, antes da publicação. Metodologia: diagnóstico inicial, correções pontuais e reexecução. Nenhuma publicação, configuração de GitHub Pages ou escrita remota foi realizada.

## Ambiente, ferramentas e alcance

| Item | Ambiente efetivamente usado |
|---|---|
| Sistema | Windows e PowerShell |
| JavaScript / Python | Node.js 24.22.3; Python 3.12.14 |
| Inspeção visual e teclado | Navegador integrado, Chromium 158.0.0.0 conforme user-agent |
| Lighthouse | 13.6.0, Chrome headless instalado 158.0.8127.37, perfil temporário |
| Acessibilidade automatizada | axe-core 4.14.1, tags WCAG 2 A/AA, 2.1 A/AA, 2.2 AA e best-practice |
| HTML | html-validate 11.22.1, preset `html-validate:standard` |
| Fontes | FontTools 4.69.1 e Brotli 1.2.1, instalados somente em tmp/ |
| Recursos e privacidade | HTTP local, Pillow, pypdf, busca de padrões conhecidos e inspeção dos arquivos |
| Servidores de desenvolvimento | Biblioteca padrão do Python, somente em 127.0.0.1:8000/8001 |

Firefox e WebKit não estavam instalados/disponíveis nas superfícies utilizadas. Não foram declarados testes nesses motores, Safari real ou aparelhos físicos. Não houve teste com leitor de tela real; houve inspeção da árvore de acessibilidade, nomes, estados e teclado. O Nu Validator não estava instalado; o validador HTML completo disponível foi usado como equivalente. O navegador integrado bloqueou a tentativa de abrir `file://` pela política de protocolos, sem contorno; a execução HTTP foi validada.

O repositório local estava inicializado na branch master, sem commits, com os arquivos do projeto ainda não versionados. Não foram criados commits, branches ou operações remotas nesta etapa.

## Diagnóstico, severidade e correções

| ID | Severidade | Evidência inicial | Correção e resultado |
|---|---|---|---|
| A01 | Alto | Axe `label-content-name-mismatch`, em três elementos: JP., PT e EN. Os nomes acessíveis não continham os rótulos visíveis. | Prefixos JP./PT/EN incluídos nos nomes acessíveis de fallback e nos dois dicionários, inclusive estados selecionados. Zero violações nas reexecuções. |
| A02 | Alto | Abrir menu pelo teclado e pressionar Tab levava diretamente a “Conhecer projetos”, pulando os links abertos. | Botão movido antes da navegação no DOM; ordenação visual preservada por Flexbox. Enter/Espaço abre e Tab entra em Sobre/About; Escape retorna ao botão. |
| A03 | Médio | Borda selecionada #B7CDF4 sobre #EFF6FF não atingia 3:1 para indicar o estado. Hover podia manter a borda fraca. | Seleção e hover usam o azul existente #2563EB; seleção também usa peso 600. Contraste não textual da borda agora acima de 3:1, sem depender apenas de mudança de cor. |
| M01 | Médio | Fontes TTF somavam 1.063.784 bytes. | WOFF2 latino/latino estendido, mantendo caracteres utilizados e eixos variáveis: 187.168 bytes, redução de 82,4%. Licenças mantidas; TTF originais em backup local ignorado. |
| M02 | Médio | Na rodada intermediária, fontes mais rápidas expuseram a compactação tardia do header: CLS mobile 0,155. | main.js externo síncrono logo após o header inicializa o menu antes da renderização de main; demais funções aguardam DOMContentLoaded e o dicionário defer. CLS mobile final de 0,028/0,031. Sem scripts, a navegação segue aberta. |
| M03 | Médio | Capturas completas/redimensionamento produziram erro de IntersectionObserver quando a altura transitória gerava margem com sinal inválido. | Ignorar alturas não finitas ou menores que 2; limitar a linha de ativação e usar negação numérica na margem. Teste isolado cobre 0, 1, negativos, NaN, infinito e restauração; capturas repetidas sem erros no console. |
| M04 | Médio, ressalva | LCP mobile variou e ultrapassou 2,5s em algumas medições de laboratório. | Fontes e CLS foram corrigidos; scores finais permanecem ≥90. Variação preservada nos relatórios, sem causa única isolada; revalidar entrega/cache na hospedagem real. Não se declara essa referência atingida em todas as amostras. |
| B01 | Baixo | Tecnologias do CCU ainda descritas como pendentes. | Leitura do código público confirmou HTML, CSS, JavaScript e Tailwind CSS; informação atualizada em PT/EN. A chave legada `projects.ccu.technologiesPending` foi mantida para compatibilidade. |

Não foi encontrado problema crítico. Os dois problemas de alta severidade foram corrigidos. A variação de LCP mobile permanece como ressalva de laboratório, descrita abaixo. Não houve redesign nem remoção de experiências, projetos, links ou conteúdo profissional.

Arquivos modificados: index.html, css/style.css, css/responsive.css, js/main.js, js/translations.js, README.md e AGENTS.md. Arquivos novos: este relatório, cinco auxiliares em tools/ e duas fontes WOFF2 em assets/fonts/. Os dois TTF deixaram o conjunto público, com backups locais preservados. O .gitignore foi revisado e mantido.

## HTML, CSS e JavaScript

| Verificação | Antes | Após as correções |
|---|---|---|
| html-validate:standard | 0 erros, 0 avisos | 0 erros, 0 avisos |
| Identificadores / headings | Estrutura preservada | 46 IDs únicos, um h1, hierarquia consistente |
| Projetos | 6 | 6; mesmos identificadores e categorias |
| Traduções | 148 por idioma | 148 por idioma, completas e simétricas |
| Alvos estáticos de tradução | 139 | 139; 137 chaves originais preservadas |
| Âncoras e referências ARIA | Verificação local disponível | Todas resolvidas |
| Sintaxe JavaScript | Verificações anteriores reexecutadas | Aprovada em ambos os scripts |
| Código inline / eval / innerHTML inseguro | Ausentes | Ausentes |
| Arquivos locais referenciados | 12 | 12; HTTP 200 em todos |

Foram conferidos DOCTYPE, charset, viewport, landmarks, listas, botões com type, atributos alt/dimensões, relações ARIA e links externos seguros. O script depois do header é externo e não constitui JavaScript inline. `translations.js` permanece defer no head; `main.js` aguarda DOMContentLoaded para todas as funcionalidades que precisam do restante do documento. A inicialização antecipada se limita ao menu, cujo HTML já existe nesse ponto.

CSS: tokens, Grid/Flexbox, breakpoints, estados dinâmicos, fontes, proporções, box model, regras de hidden e foco foram revisados. As media queries continuam em responsive.css. Não foram encontradas propriedades inválidas relevantes ou conflitos adicionais nas verificações executadas. Os `!important` preservados atendem hidden e movimento reduzido; não foram introduzidas alturas rígidas em textos ou mecanismos para esconder overflow global.

Os scripts continuam legíveis, sem dependências da aplicação ou variáveis globais adicionais. Apenas PortfolioI18n é exposto. Capturas e ferramentas de auditoria não são carregadas pelo index.html normal.

## Responsividade, zoom e inspeção visual

Larguras exigidas, em PT e EN: **320, 360, 375, 390, 430, 600, 768, 820, 1024, 1280, 1440 e 1920 CSS pixels**. Também foram executados **767, 769, 1023 e 1025px**, imediatamente próximos dos breakpoints, e **640/854px** como reflows complementares. Foram medidos 52 estados, incluindo menus abertos nas larguras menores que 768px, com altura de 900px na matriz.

Resultados: nenhuma rolagem horizontal indevida, nenhum elemento fora da largura medida e nenhuma sobreposição entre controles do header. Containers, imagens e grades foram conferidos. O container mantém a largura máxima em desktop; os cards não têm descrições truncadas. Filtros reorganizam a grade sem deixar uma área reservada ao Kurio oculto.

Foi inspecionado o modo horizontal **844×390**, com header estático em telas baixas, sem overflow. Texto ampliado a **200%**, por regra externa de teste que define html em 32px, foi observado em **1280×900** nos dois idiomas, sem overflow ou sobreposição. Isso é ampliação de texto controlada, não zoom nativo do navegador.

A superfície integrada não expôs controle de zoom nativo; o atalho tentado não alterou o viewport. Não se declara teste real de zoom a 125/150/200%. Os reflows equivalentes de 1024, aproximadamente 854 e 640 CSS pixels, além de 320 CSS pixels, foram executados. A meta viewport não restringe ampliação.

Inspeção visual: páginas completas desktop/mobile em PT/EN, hero, fotografia, projetos, Kurio, filtro selecionado, menu aberto, experiência, formação, contato e footer. A referência CCU continua limitada a 264px e identificada como referência do repositório. Os quatro placeholders continuam explicitamente provisórios. Não foram produzidas imagens falsas.

## Acessibilidade

### Automação e inspeção manual

Na linha de base, axe encontrou **uma regra violada em três nós**. Após as correções, as execuções desktop 1440px e mobile 390px, em ambos os idiomas, tiveram **zero violações e zero resultados incompletos**. Também foram auditados o menu aberto e o filtro Estudos e IA selecionado, sem violações. Uma execução adicional no viewport padrão foi preservada nos artefatos.

O Lighthouse já apresentava Accessibility 100 na linha de base, apesar do problema de label encontrado pelo axe. Isso reforça que pontuação automatizada isolada não certifica conformidade WCAG 2.2 AA. A auditoria adotou esses critérios como referência, com evidências limitadas aos testes descritos.

Foi percorrida uma sequência de 33 alvos de teclado no desktop: foco visível, sem foco coberto pelo header e sem armadilha observada. Skip link funcionou e direcionou o foco ao main. Tab, Shift+Tab, Enter, Espaço e Escape foram usados. Em mobile, o menu foi aberto por teclado e Tab entrou no primeiro link; navegar fechou o menu e focou a seção; Escape restaurou o foco ao botão; links fechados ficaram fora da sequência de tabulação. Redimensionamento e clique fora também foram reexecutados.

Landmarks, headings, nomes dos controles, alt, ícone decorativo, aria-expanded/controls/pressed/current, lang e regiões de status foram inspecionados na árvore de acessibilidade. As mensagens de filtros e clipboard são textuais e possuem status polite. Não foram realizados testes de fala de leitor de tela real.

### Contraste e tamanho dos alvos

Foram conferidos texto principal/secundário, links, botões, tags, identificadores, placeholders, disponibilidade, feedback e estados de seleção/foco/hover. As combinações estáticas de texto verificadas têm pelo menos 4,5:1; a disponibilidade verde sobre o fundo principal é a menor das combinações de texto amostradas, em aproximadamente 4,76:1. A borda azul de seleção e o contorno de foco superam 3:1 sobre seus fundos claros. O relatório local de contraste registra os valores específicos.

Botões principais, idiomas, menu e filtros têm altura mínima de 44px; os idiomas têm também largura mínima de 44px. Alguns links textuais curtos e a marca têm largura menor que 44px, mas superior a 24px, com espaçamento entre alvos. Isso foi registrado como oportunidade de conforto, sem falha demonstrada do mínimo aplicável de WCAG 2.2 AA. Não se alterou a composição apenas para aumentar todos os links textuais a 44×44.

Movimento reduzido foi exercitado por fixture que faz matchMedia indicar reduce; nenhuma entrada foi acionada e nenhum conteúdo ficou invisível. A regra CSS correspondente foi inspecionada. A configuração global do sistema operacional não foi alterada.

## Regressão funcional e internacionalização

| Fluxo reexecutado | Resultado observado |
|---|---|
| Primeira visita / idioma inválido | Português |
| PT → EN → PT; reload em EN | Tradução imediata e preferência preservada |
| Armazenamento bloqueado | Alternância funcional na página; demais funções habilitadas |
| Comparação do DOM em EN | Sem divergências em textos e atributos marcados; título, locale e lang corretos |
| Filtros | all=6; web=2; software-ux=1; tools=1; studies-ai=2 |
| Filtros por Espaço/Enter | Operação e aria-pressed corretos |
| Idioma com filtro ativo | Seleção e quantidade preservadas; status traduzido |
| Categoria vazia controlada | 0 projetos, mensagem apropriada |
| Menu aberto durante troca de idioma | Estado aberto preservado; label atualizado |
| Escape, navegação, clique fora, resize | Estados e foco corretos |
| Navegação ativa | Nenhum link no hero; um link após rolar; Contato no footer; hash não alterado pelo scroll |
| Clipboard real | Conteúdo lido correspondeu ao e-mail público |
| Falha de clipboard | Mensagem de erro/manual, sem falso sucesso |
| Cópia pendente e Enter repetido | Uma única operação na fixture; aria-disabled/busy e foco preservados |
| Troca de idioma durante feedback | Mensagem e botão traduzidos |
| Animação e filtragem | Sem cards permanentemente invisíveis |
| Ano | 2026, atualizado somente no elemento próprio e preservado ao traduzir |
| Sem observers | Conteúdo e filtros disponíveis; animações dispensadas |
| Sem main.js | Página em português, navegação aberta e controles dependentes desabilitados |
| Sem translations.js | Página em português; demais funções operam, seletor permanece desabilitado |
| Sem scripts da aplicação | Português, seis projetos, imagem, navegação, contato e currículo acessíveis |

O teste sem scripts foi feito removendo-os somente da resposta HTTP de teste. Não equivale a desabilitar globalmente o motor JavaScript; o navegador não expôs esse controle. A aplicação real mantém disabled no HTML e não oculta conteúdo esperando scripts.

O inglês foi revisado para preservar o caráter acadêmico dos conhecimentos, o estudo independente do Missing Semester e as simulações do Kurio. Instituição, tecnologias, marcas e nomes próprios foram mantidos quando apropriado. O currículo em inglês continua inexistente: os botões em EN indicam que o PDF está em português e não fazem requisições para um arquivo inglês.

## Desempenho de laboratório

Lighthouse local, armazenamento/perfil temporários, mesmas configurações por perfil antes/depois. Desktop usa o preset desktop. Mobile usa 412×823, DPR 1,75, throttling simulate, RTT 150ms, throughput 1638,4 Kbps e CPU 4×. O servidor de laboratório sem compressão/cache de produção é o mesmo. Uma pequena preparação externa de localStorage seleciona o idioma em todas as medições dos dois momentos; nenhuma funcionalidade ou conteúdo é removido para elevar a pontuação.

### Bateria inicial e última bateria com os arquivos corrigidos

| Perfil | Performance antes → final | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Desktop PT | 96 → 100 | 100 → 100 | 100 → 100 | 100 → 100 |
| Mobile PT | 98 → 93 | 100 → 100 | 100 → 100 | 100 → 100 |
| Desktop EN | 96 → 100 | 100 → 100 | 100 → 100 | 100 → 100 |
| Mobile EN | 98 → 99 | 100 → 100 | 100 → 100 | 100 → 100 |

Cada célula dessa tabela corresponde à execução inicial e à última execução daquele perfil, não à melhor pontuação escolhida. Todas atingiram as metas aspiracionais de score. A queda na última amostra mobile PT está explicitamente registrada.

| Perfil | LCP antes → final (s) | CLS antes → final | FCP final (s) | TBT final (ms) | Speed Index final (s) |
|---|---|---|---|---|---|
| Desktop PT | 1,370 → 0,693 | 0,0310 → 0,0309 | 0,424 | 5 | 0,424 |
| Mobile PT | 1,272 → 3,011 | 0,0283 → 0,0283 | 1,664 | 106 | 1,664 |
| Desktop EN | 1,366 → 0,689 | 0,0302 → 0,0300 | 0,424 | 8 | 0,424 |
| Mobile EN | 1,273 → 1,242 | 0,0300 → 0,0306 | 1,242 | 126 | 1,242 |

Houve variação entre as rodadas mobile: após a estabilização do menu, foram observadas amostras de LCP entre aproximadamente **1,22 e 3,04s**, com Performance entre **93 e 100**. Duas repetições adicionais em EN resultaram em LCP de 1,239s e 1,223s; uma medição anterior de EN apresentou 3,039s. Uma rodada anterior de PT teve 1,238s, enquanto a última teve 3,011s. Nenhuma amostra foi descartada dos artefatos.

Assim, a referência de **LCP ≤2,5s não foi atingida em todas as execuções mobile**. O CLS permaneceu abaixo de 0,1 após a correção de inicialização. Os relatórios apontam recursos bloqueantes/cadeias de dependências e condições de entrega locais; a variação não foi isolada como uma única causa. É necessário medir novamente no endereço publicado. Esses resultados não são métricas de usuários reais nem comprovação definitiva de desempenho em produção.

### Recursos e decisões de otimização

As duas fontes passaram de 1.063.784 para 187.168 bytes, mantendo os eixos Inter opsz/wght e JetBrains Mono wght. Foram reabertas e comparadas à cobertura dos caracteres utilizados. Não há build obrigatório ou preload indiscriminado. `font-display: swap` permanece. A fotografia principal continua eager/fetchpriority high; imagens secundárias continuam lazy, com dimensões explícitas. As imagens WebP mantidas têm aproximadamente 95 KiB (perfil), 91 KiB (Kurio) e 6 KiB (CCU).

O conjunto de 12 arquivos referenciados, incluindo o currículo, soma cerca de **469 KiB**, sem contar licenças/documentação. Isso é inventário de arquivos, não transferência inicial: imagens lazy e PDF podem não ser solicitados imediatamente. Lighthouse registra o peso e as requisições efetivamente coletados em cada JSON.

Avisos locais de cache, compressão, imagens responsivas e minificação não foram mascarados. Cache/compressão devem ser verificados na hospedagem real; o código permanece legível para a atividade acadêmica, sem bundler/minificação obrigatória. Variantes de imagem poderiam reduzir mais bytes, mas não foram introduzidas para perseguir pontuação em uma auditoria já acima da meta de Performance.

## Links, conteúdo, segurança e privacidade

| URL presente na página | Resultado da consulta HTTP |
|---|---|
| GitHub pessoal | 200 |
| Repositório Kurio | 200 |
| Demonstração Kurio/Vercel | 200 |
| Repositório CCU | 200 |
| Repositório Dotfiles | 200 |
| Repositório Missing Semester | 200 |
| Repositório Engenharia de Prompt e Aplicações em IA | 200 |
| LinkedIn fornecido | 999; consulta bloqueada/restrita, validade não concluída |

O LinkedIn foi preservado, sem classificá-lo como quebrado. Nenhum link fictício foi adicionado. READMEs públicos de Dotfiles, Missing Semester e Engenharia de Prompt confirmaram as descrições. O código do [CCU](https://github.com/joaoteixeirapedro/Comunidade-Crista-Umbandista.html/blob/main/siteccumodelo2/index.html) confirmou as tecnologias. Não foram encontrados recursos adicionais adequados que justificassem substituir os placeholders nesta auditoria; os estudos têm documentação textual e a referência externa de atividade de IA não foi incorporada sem revisão adicional. Nenhum projeto privado foi consultado.

O PDF público de uma página foi reaberto: telefone ausente no texto, metadados, objetos e stream decodificado; zero anexos. As três imagens WebP não contêm EXIF/XMP. Foram revistos os arquivos públicos e os padrões conhecidos de credenciais, tokens e chaves privadas, sem achados; nenhum .env ou original privado foi encontrado no conjunto público. O currículo e a fotografia originais não foram modificados. Links target=_blank possuem noopener/noreferrer. O .gitignore já cobre originais, tmp, node_modules, configurações e arquivos locais; não exigiu alteração.

Os arquivos operacionais do site mantêm caminhos relativos, sem caminhos locais privados. Ferramentas e fixtures estão separadas. Na preparação da hospedagem, entregar somente os recursos apropriados; o .gitignore não protege contra uma cópia manual indevida de tmp ou Downloads.

SEO: título/description, idioma, headings, alt, favicon, Open Graph e links descritivos revisados; nenhuma restrição acidental de indexação. Português e inglês compartilham a mesma URL e dependem de JavaScript: não há indexação independente garantida para EN. Não foram criadas rotas ou hreflang para páginas inexistentes. Canonical, og:url e outros metadados dependentes do domínio devem aguardar a URL real no Prompt 5.

## Reprodução e evidências

Para os testes sem dependências de auditoria adicionais, na raiz:

```powershell
node tools/quality-check.cjs
node tools/test-translations.cjs
node tools/test-navigation.cjs
```

Para validação HTML completa, axe e Lighthouse opcionais:

```powershell
pnpm --dir tmp/audit/tools add --ignore-scripts lighthouse axe-core html-validate
node tools/quality-check.cjs --require-html
python tools/audit-server.py
```

Abrir `http://127.0.0.1:8000/?audit=1&phase=after&lang=pt-BR` ou lang=en. O resultado axe fica em output oculto audit-result e é gravado em tmp/audit/after; F8 repete a execução para estados modificados. Os arquivos de teste não são carregados pela página normal.

Exemplo Lighthouse em Windows, usando um Chrome instalado e perfil temporário:

```powershell
# Se necessário, definir CHROME_PATH no terminal para a instalação local do Chrome.
node tmp/audit/tools/node_modules/lighthouse/cli/index.js 'http://127.0.0.1:8000/?lh-lang=pt-BR' --preset=desktop --chrome-flags='--headless=new --no-first-run --no-default-browser-check' --output=json --output=html --output-path=tmp/audit/after/lighthouse-desktop-pt --only-categories=performance,accessibility,best-practices,seo --no-enable-error-reporting
```

Para mobile, omitir --preset=desktop. Para inglês, usar lh-lang=en. Manter as mesmas condições para comparar rodadas; não misturar dados de laboratório com dados de usuários reais. O Chrome headless inicial não pôde ser iniciado no sandbox restrito; a auditoria foi executada com a permissão nativa necessária, sem alterar o perfil de navegação do usuário.

Fixtures disponíveis em `/?scenario=...`: storage-invalid, storage-blocked, clipboard-missing, clipboard-rejected, clipboard-delayed, no-observers, reduced-motion, empty-category, animation-events, no-js, no-main, no-translations e text200. Elas simulam falhas/estados somente na resposta do servidor de desenvolvimento. O site publicado não terá essas rotas ou dependências.

Artefatos locais, separados e ignorados pelo Git:

- `tmp/audit/before/`: HTML inicial, axe e Lighthouse iniciais, ordem de foco e fontes TTF de backup.
- `tmp/audit/intermediate/` e `previous-measurements/`: resultados intermediários preservados, inclusive o CLS corrigido e a variação mobile.
- `tmp/audit/after/`: resultados finais, matriz de 52 estados, regressões, traduções, console, privacidade e repetições mobile.
- `tmp/audit/external-links.json`, `font-optimization.json`: detalhes de links e recursos.
- `tmp/audit/screenshots/`: páginas completas desktop/mobile PT/EN e capturas de hero, projetos, Kurio, menu, filtro, experiência e contato.

As capturas foram inspecionadas e não fazem parte dos recursos utilizados pelo site. Relatórios extensos, pacotes e imagens de testes não devem entrar na publicação. O visitante não precisa instalar qualquer ferramenta para abrir o portfólio.

## Limitações, pendências e prontidão

Sem problemas críticos ou de alta severidade conhecidos após as correções. A aplicação está **pronta para a revisão e preparação de publicação do Prompt 5**, com as ressalvas registradas:

- LCP mobile variou e ultrapassou 2,5s em algumas amostras; medir na hospedagem real e revisar entrega/cache conforme necessário.
- Firefox, WebKit/Safari, dispositivos físicos, leitor de tela real e zoom nativo não foram testados.
- Abertura por file:// foi bloqueada pela política da ferramenta; execução HTTP validada. O código mantém a compatibilidade prevista sem módulos/fetch e com fallback das APIs.
- LinkedIn precisa de conferência manual em navegação comum antes da publicação.
- Currículo inglês, capturas de quatro projetos e referência CCU de maior resolução permanecem pendentes, sem links falsos ou conteúdo inacessível por isso.
- Confirmar conteúdo final, URL pública e metadados associados somente na etapa 5. A indexação separada dos idiomas não é garantida pela arquitetura de URL única.

Não há declaração de conformidade integral com WCAG nem garantia de desempenho em produção. Nenhuma publicação foi realizada durante a etapa 4.

## Complemento — publicação da etapa 5

Em 27/11/2026, o [portfólio](https://joaoteixeirapedro.github.io/) foi publicado no [repositório público](https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io), com Pages em main, raiz e HTTPS obrigatório. A implantação inicial do commit 37e2634 foi concluída com sucesso; os testes HTTP e de navegador confirmaram disponibilidade.

Quatorze recursos públicos retornaram 200 e corresponderam aos arquivos revisados. PT/EN foram testados em 320, 390, 768, 1024 e 1440px, sem overflow; menu, filtros, persistência, navegação, ano, fontes, imagens e download do PDF foram verificados. Console observado sem erros/avisos. A Promise de clipboard resolveu com feedback de sucesso, mas a leitura do clipboard pela ferramenta retornou vazio; o conteúdo efetivamente copiado não foi confirmado nesta verificação de produção. Sete links externos responderam 200; LinkedIn continuou em 999, inconclusivo.

Lighthouse 13.6.0 na URL HTTPS, em português e com perfis novos: desktop P/A/BP/SEO 100/100/100/100, LCP 0,569s, CLS 0,0323, FCP 0,489s e TBT 0ms; mobile 99/100/100/100, LCP/FCP 1,179s, CLS 0,0283 e TBT 97ms. São amostras de laboratório sobre produção, sem garantia de Core Web Vitals para usuários reais. Inglês passou nos testes funcionais, mas não recebeu Lighthouse em produção: a CLI usada iniciou perfis novos no idioma padrão e não foi configurada para preservar a preferência EN. Não se reutilizam os números locais como medições EN públicas.

Relatórios JSON/HTML, verificação HTTP e capturas reais estão em tmp/production/, ignorado e fora da publicação. [Registro final, implantação e limitações](publication.md).
