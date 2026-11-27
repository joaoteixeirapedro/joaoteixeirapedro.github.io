# Entrega acadêmica — Portfólio profissional pessoal

## Identificação e objetivo

- Autor: João Pedro Teixeira.
- Curso: Engenharia de Software.
- Instituição: UDF.
- Disciplina: Desenvolvimento Front-End.

Aplicar HTML, CSS e JavaScript na criação de um portfólio responsivo e organizado, apresentando estudos, projetos e experiência profissional para oportunidades de estágio. Não foram fornecidos nome do professor ou matrícula.

## Atendimento aos requisitos

| Requisito do professor | Implementação | Evidência | Estado |
|---|---|---|---|
| Site portfólio | Página única com apresentação, competências, seis projetos, experiência, formação e contato | [index.html](../index.html) | Implementado |
| Hospedagem no GitHub Pages | Site pessoal publicado, main, raiz e HTTPS | [Portfólio verificado](https://joaoteixeirapedro.github.io/), [registro](publication.md) | Concluído em 27/11/2026 |
| HTML, CSS e JavaScript | Aplicação estática sem frameworks | [HTML](../index.html), [CSS](../css/style.css), [JavaScript](../js/main.js) | Implementado |
| Responsividade móvel | Mobile first, Flexbox, Grid e media queries | [CSS responsivo](../css/responsive.css), [auditoria](quality-audit.md) | Validado localmente nos estados documentados |
| Arquitetura organizada | Separação entre conteúdo, estilos, interações, imagens, documentos e ferramentas | [Arquitetura no README](../README.md#arquitetura) | Implementado |

O requisito de hospedagem foi confirmado pela implantação bem-sucedida do Pages e pelo carregamento efetivo da URL HTTPS, além dos testes dos recursos e funcionalidades publicados.

## Funcionalidades e decisões técnicas

O sistema de idiomas mantém dicionários PT/EN com 148 chaves cada. Eventos atualizam folhas de texto e atributos do DOM; localStorage guarda a preferência quando disponível. O menu usa aria-expanded, teclado e restauração de foco. Os filtros usam categorias e hidden sem recriar os cards. A cópia de e-mail utiliza Clipboard API com feedback após a conclusão ou instrução manual em caso de erro. Intersection Observer identifica a seção ativa e aciona entradas discretas, respeitando movimento reduzido.

HTML, CSS e JavaScript foram utilizados diretamente para atender aos requisitos e tornar os conceitos demonstráveis, sem frameworks ou compilação. A arquitetura estática permite hospedagem no GitHub Pages. A separação de arquivos facilita localizar e revisar conteúdo, identidade visual e comportamento. Flexbox, Grid e media queries reorganizam o layout conforme a largura disponível. JavaScript complementa o HTML e o CSS; sem scripts, conteúdo, navegação, contato e currículo continuam acessíveis em português.

## Evidências de qualidade

A auditoria local verificou 18 larguras entre 320 e 1920 CSS pixels, PT/EN e 52 estados. Foram exercitados menu, filtros, persistência, clipboard, teclado, foco e falhas controladas. HTML apresentou zero erros/avisos no html-validate; sete execuções axe finais não apontaram violações. Chrome/Chromium foi o navegador efetivamente testado. O PDF público foi inspecionado sem telefone pessoal e os originais foram preservados.

Lighthouse local da etapa 4: Performance desktop PT/EN 100/100, mobile PT/EN 93/99; Accessibility, Best Practices e SEO 100 nos quatro perfis. São resultados locais, não de produção nem certificação WCAG. LCP móvel variou entre cerca de 1,22 e 3,04s. Não houve testes em Firefox/Safari, aparelhos físicos, leitor de tela real ou zoom nativo. [Detalhes e limites](quality-audit.md).

## Processo de desenvolvimento

1. Fundação: arquitetura, HTML semântico, conteúdo confirmado, retrato otimizado e currículo público revisado.
2. Identidade visual: CSS, tipografia local, tokens, componentes e composição responsiva.
3. Interatividade: idiomas, persistência, menu, filtros, navegação ativa, clipboard, animações e ano.
4. Auditoria: diagnóstico, correções de acessibilidade, foco, fontes e layout; reexecução e documentação dos testes.
5. Entrega: revisão dos arquivos públicos, SEO, documentação, commit e envio ao repositório público. GitHub Pages confirmado em main, raiz, com HTTPS e implantação bem-sucedida; recursos, funcionalidades e responsividade testados em produção.

Ferramentas de inteligência artificial apoiaram planejamento, implementação, revisão, documentação e testes. O registro não atribui ao estudante trabalho independente que não tenha sido demonstrado. Este documento auxilia a apresentação e não substitui a compreensão do código.

## Roteiro de apresentação

Demonstrar a estrutura HTML, um layout Grid/Flexbox e seus breakpoints; alternar PT/EN e recarregar; abrir o menu móvel por teclado; filtrar projetos; copiar o e-mail e explicar o tratamento de erros. Explicar como as funcionalidades dependentes de JS são habilitadas e como o conteúdo permanece disponível sem scripts. Após publicar, demonstrar a URL HTTPS e as configurações efetivas do Pages.

## Links de entrega

Publicação confirmada em 27/11/2026:

- [Portfólio público em HTTPS](https://joaoteixeirapedro.github.io/).
- [Repositório público](https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io).
- [Documentação técnica](https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io/blob/main/README.md).
- [Relatório de qualidade](https://github.com/joaoteixeirapedro/joaoteixeirapedro.github.io/blob/main/docs/quality-audit.md).

Em produção: Chrome/Chromium, PT/EN em 320, 390, 768, 1024 e 1440px sem overflow observado. Recursos públicos e PDF disponíveis, menu, filtros, idiomas e persistência funcionais, console sem erros observados. Lighthouse PT: Performance 100 desktop / 99 mobile e demais categorias 100 nos dois perfis. Clipboard retornou sucesso, mas a leitura do conteúdo pela ferramenta foi inconclusiva. [Medições e limitações](publication.md).

Documentação disponível localmente: [README](../README.md), [qualidade](quality-audit.md) e [publicação](publication.md).
