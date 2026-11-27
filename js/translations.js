(() => {
  "use strict";

  const translations = {
    "pt-BR": {
      "meta.title": "João Pedro Teixeira | Estudante de Engenharia de Software",
      "meta.description": "Portfólio de João Pedro Teixeira, estudante de Engenharia de Software na UDF. Projetos, estudos e trajetória profissional em Brasília, Brasil.",
      "meta.ogTitle": "João Pedro Teixeira | Portfólio",
      "meta.ogDescription": "Conheça os projetos, estudos e a trajetória de João Pedro Teixeira, estudante de Engenharia de Software.",
      "accessibility.skipLink": "Ir para o conteúdo principal",
      "header.brandLabel": "JP. — João Pedro Teixeira — início",
      "nav.label": "Navegação principal",
      "nav.about": "Sobre",
      "nav.skills": "Tecnologias",
      "nav.projects": "Projetos",
      "nav.experience": "Experiência",
      "nav.education": "Formação",
      "nav.contact": "Contato",
      "language.label": "Idioma",
      "language.ptLabel": "PT — Mudar para português",
      "language.enLabel": "EN — Mudar para inglês",
      "nav.openMenu": "Abrir menu de navegação",
      "nav.menuButton": "Menu",
      "header.featureNote": "Escolha entre português e inglês. Em telas pequenas, use o botão de menu para acessar a navegação.",
      "hero.availability": "Disponível para oportunidades de estágio",
      "hero.greeting": "Olá, eu sou",
      "hero.role": "Estudante de Engenharia de Software",
      "hero.description": "Estudante de Engenharia de Software na UDF, com interesse em desenvolvimento de aplicações, engenharia de software e inteligência artificial. Busco transformar conhecimento teórico em projetos práticos, desenvolvendo soluções funcionais, acessíveis e bem documentadas.",
      "hero.location": "Brasília, Brasil",
      "hero.english": "Inglês C1 — Avançado",
      "hero.projectsButton": "Conhecer projetos",
      "hero.resumeButton": "Baixar currículo em português (PDF)",
      "hero.photoAlt": "João Pedro Teixeira, sorrindo, de óculos e terno, em um jardim.",
      "about.eyebrow": "Perfil",
      "about.title": "Sobre mim",
      "about.introduction": "Sou João Pedro de Sousa Correa Teixeira, estudante de Engenharia de Software no Centro Universitário do Distrito Federal — UDF, com graduação iniciada em 2026. Tenho interesse em desenvolvimento frontend e backend, dados e inteligência artificial.",
      "about.studies": "Estudo programação, bancos de dados e ferramentas de desenvolvimento e busco aplicar os conhecimentos acadêmicos em projetos práticos, com atenção à documentação, aos requisitos e à experiência de quem utiliza cada solução.",
      "about.communication": "Minha experiência como intérprete médico em português e inglês envolve comunicação técnica e resolução de problemas em tempo real. Busco uma oportunidade de estágio para ampliar minha experiência prática e contribuir com equipes de tecnologia.",
      "skills.eyebrow": "Conhecimentos em prática",
      "skills.title": "Tecnologias e competências",
      "skills.description": "Tecnologias e conhecimentos utilizados em estudos e projetos, em desenvolvimento contínuo.",
      "skills.frontend.title": "Frontend",
      "skills.programming.title": "Programação e dados",
      "skills.programming.logic": "Lógica de programação",
      "skills.tools.title": "Ferramentas de desenvolvimento",
      "skills.engineering.title": "Engenharia de Software",
      "skills.engineering.elicitation": "Levantamento de requisitos",
      "skills.engineering.documentation": "Documentação de requisitos",
      "skills.engineering.agile": "Metodologias ágeis",
      "skills.engineering.stories": "Histórias de usuário",
      "skills.design.title": "Design e UX",
      "skills.design.prototyping": "Prototipação",
      "skills.design.usability": "Testes de usabilidade",
      "skills.ai.title": "Inteligência Artificial",
      "skills.ai.prompt": "Engenharia de prompt",
      "skills.ai.generative": "IA generativa",
      "skills.ai.assisted": "Programação assistida por IA",
      "projects.eyebrow": "Trabalhos e estudos",
      "projects.title": "Projetos selecionados",
      "projects.description": "Projetos de desenvolvimento, trabalhos acadêmicos e estudos independentes.",
      "projects.filterLabel": "Filtrar projetos por categoria",
      "projects.filters.all": "Todos",
      "projects.filters.web": "Desenvolvimento Web",
      "projects.filters.software-ux": "Engenharia de Software e UX",
      "projects.filters.tools": "Ferramentas",
      "projects.filters.studies-ai": "Estudos e IA",
      "projects.filterNote": "Todos os projetos estão disponíveis abaixo. Os filtros exigem JavaScript.",
      "projects.empty": "Nenhum projeto nesta categoria.",
      "projects.kurio.imageAlt": "Recorte da captura real do Kurio com o hero e o catálogo de NFTs.",
      "projects.kurio.visualPlaceholder": "Captura real do Kurio · recorte do catálogo desktop.",
      "projects.kurio.featured": "Projeto em destaque",
      "projects.kurio.title": "Kurio: NFT Marketplace",
      "projects.kurio.category": "Desenvolvimento Web",
      "projects.kurio.description": "Marketplace de NFTs desenvolvido para um desafio técnico de frontend da Jungle Gaming. Possui catálogo, busca, filtros, favoritos, carrinho persistente, checkout simulado, integração com APIs simuladas e testes automatizados.",
      "projects.kurio.simulationNote": "Pagamentos, contas e conexões de carteira são simulados.",
      "projects.kurio.technologiesTitle": "Tecnologias e competências",
      "projects.kurio.repositoryLink": "Ver repositório de Kurio: NFT Marketplace",
      "projects.kurio.demoLink": "Abrir demonstração de Kurio: NFT Marketplace",
      "projects.ccu.title": "Site institucional CCU",
      "projects.ccu.category": "Desenvolvimento Web",
      "projects.ccu.imageAlt": "Recorte da referência visual do CCU disponível no repositório do projeto.",
      "projects.ccu.visualPlaceholder": "Referência visual do repositório CCU · recorte de screen.png.",
      "projects.ccu.description": "Site institucional desenvolvido para apresentar informações sobre a organização, suas atividades, calendário, localização e canais de contato.",
      "projects.ccu.technologiesTitle": "Tecnologias e competências",
      "projects.ccu.technologiesPending": "HTML, CSS, JavaScript e Tailwind CSS.",
      "projects.ccu.repositoryLink": "Ver repositório de Site institucional CCU",
      "projects.jogaai.title": "JogaAí",
      "projects.jogaai.category": "Engenharia de Software e UX",
      "projects.jogaai.visualPlaceholder": "Representação provisória · captura pendente.",
      "projects.jogaai.description": "Projeto acadêmico de aplicativo voltado à conexão de jogadores e organização de partidas esportivas coletivas. Envolve prototipação, experiência do usuário, levantamento de requisitos e modelagem de software.",
      "projects.jogaai.technologiesTitle": "Tecnologias e competências",
      "projects.jogaai.tech.requirements": "Engenharia de Requisitos",
      "projects.dotfiles.title": "Dotfiles",
      "projects.dotfiles.category": "Ferramentas",
      "projects.dotfiles.visualPlaceholder": "Representação provisória · captura pendente.",
      "projects.dotfiles.description": "Configurações pessoais de ambiente Linux, incluindo personalização do Bash, configuração do tmux e script de instalação para reprodução do ambiente de desenvolvimento.",
      "projects.dotfiles.technologiesTitle": "Tecnologias e competências",
      "projects.dotfiles.repositoryLink": "Ver repositório de Dotfiles",
      "projects.missing-semester.title": "MIT: The Missing Semester",
      "projects.missing-semester.category": "Estudos e IA",
      "projects.missing-semester.visualPlaceholder": "Representação provisória · captura pendente.",
      "projects.missing-semester.description": "Repositório de estudos independentes e exercícios do curso The Missing Semester of Your CS Education, abordando ferramentas de linha de comando, ambiente de desenvolvimento, depuração e análise de desempenho.",
      "projects.missing-semester.studyNote": "Estudo independente em andamento, sem vínculo acadêmico formal com o MIT.",
      "projects.missing-semester.technologiesTitle": "Tecnologias e competências",
      "projects.missing-semester.tech.dev-tools": "Ferramentas de desenvolvimento",
      "projects.missing-semester.repositoryLink": "Ver repositório de MIT: The Missing Semester",
      "projects.prompt-engineering.title": "Engenharia de Prompt e Aplicações em IA",
      "projects.prompt-engineering.category": "Estudos e IA",
      "projects.prompt-engineering.visualTitle": "Prompt / IA",
      "projects.prompt-engineering.visualPlaceholder": "Representação provisória · captura pendente.",
      "projects.prompt-engineering.description": "Repositório de atividades acadêmicas sobre elaboração e avaliação de prompts, tokenização, contexto e programação assistida por inteligência artificial.",
      "projects.prompt-engineering.technologiesTitle": "Tecnologias e competências",
      "projects.prompt-engineering.tech.generative": "IA generativa",
      "projects.prompt-engineering.repositoryLink": "Ver repositório de Engenharia de Prompt e Aplicações em IA",
      "experience.eyebrow": "Trajetória profissional",
      "experience.title": "Experiência profissional",
      "experience.interpreter.title": "Intérprete Médico — Português e Inglês",
      "experience.interpreter.responsibility1": "Comunicação técnica em ambiente internacional.",
      "experience.interpreter.responsibility2": "Interpretação bilíngue.",
      "experience.interpreter.responsibility3": "Resolução de problemas em tempo real.",
      "experience.support.title": "Operador de Teleatendimento",
      "experience.support.responsibility1": "Atendimento e suporte a usuários.",
      "experience.support.responsibility2": "Atualização de sistemas.",
      "experience.support.responsibility3": "Manutenção de registros.",
      "education.eyebrow": "Aprendizado contínuo",
      "education.title": "Formação acadêmica",
      "education.degree": "Bacharelado em Engenharia de Software",
      "education.institution": "Centro Universitário do Distrito Federal — UDF.",
      "education.present": " — Presente",
      "education.additionalTitle": "Estudos complementares",
      "education.independentDescription": "Estudos independentes em ferramentas de desenvolvimento.",
      "education.independentStatus": "Em andamento. Sem vínculo acadêmico formal com o MIT.",
      "education.languagesTitle": "Idiomas",
      "education.portuguese": "Português — Nativo.",
      "education.english": "Inglês — C1 (Avançado).",
      "contact.eyebrow": "Contato",
      "contact.title": "Vamos conversar?",
      "contact.description": "Estou aberto a oportunidades de estágio, projetos e conexões profissionais na área de tecnologia.",
      "contact.copyButton": "Copiar endereço de e-mail",
      "contact.copyNote": "Você também pode selecionar o endereço e copiá-lo manualmente ou abrir o link de e-mail.",
      "contact.resumeButton": "Baixar currículo em português (PDF)",
      "footer.copyright": "© ",
      "footer.technology": "Desenvolvido com HTML, CSS e JavaScript.",
      "footer.backToTop": "Voltar ao início",
      "language.ptCurrent": "PT — Português — idioma atual",
      "language.enCurrent": "EN — Inglês — idioma atual",
      "nav.closeMenu": "Fechar menu de navegação",
      "projects.countOne": "{count} projeto exibido.",
      "projects.countOther": "{count} projetos exibidos.",
      "contact.copyPending": "Copiando e-mail…",
      "contact.copySuccessButton": "E-mail copiado!",
      "contact.copySuccess": "Endereço de e-mail copiado.",
      "contact.copyError": "Não foi possível copiar o e-mail. Selecione o endereço e copie manualmente."
    },
    "en": {
      "meta.title": "João Pedro Teixeira | Software Engineering Student",
      "meta.description": "Portfolio of João Pedro Teixeira, a Software Engineering student at UDF. Projects, studies and professional background in Brasília, Brazil.",
      "meta.ogTitle": "João Pedro Teixeira | Portfolio",
      "meta.ogDescription": "Explore the projects, studies and background of João Pedro Teixeira, a Software Engineering student.",
      "accessibility.skipLink": "Skip to main content",
      "header.brandLabel": "JP. — João Pedro Teixeira — home",
      "nav.label": "Main navigation",
      "nav.about": "About",
      "nav.skills": "Technologies",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.education": "Education",
      "nav.contact": "Contact",
      "language.label": "Language",
      "language.ptLabel": "PT — Switch to Portuguese",
      "language.enLabel": "EN — Switch to English",
      "language.ptCurrent": "PT — Portuguese — current language",
      "language.enCurrent": "EN — English — current language",
      "nav.menuButton": "Menu",
      "nav.openMenu": "Open navigation menu",
      "nav.closeMenu": "Close navigation menu",
      "header.featureNote": "Choose Portuguese or English. On small screens, use the menu button to access navigation.",
      "hero.availability": "Available for internship opportunities",
      "hero.greeting": "Hi, I'm",
      "hero.role": "Software Engineering Student",
      "hero.description": "I study Software Engineering at UDF, with an interest in application development, software engineering and artificial intelligence. I aim to turn theoretical knowledge into practical projects, building functional, accessible and well-documented solutions.",
      "hero.location": "Brasília, Brazil",
      "hero.english": "English C1 — Advanced",
      "hero.projectsButton": "Explore projects",
      "hero.resumeButton": "Download résumé in Portuguese (PDF)",
      "hero.photoAlt": "João Pedro Teixeira smiling, wearing glasses and a suit, in a garden.",
      "about.eyebrow": "Profile",
      "about.title": "About me",
      "about.introduction": "I am João Pedro de Sousa Correa Teixeira, a Software Engineering student at Centro Universitário do Distrito Federal — UDF. I began my degree in 2026 and am interested in frontend and backend development, data and artificial intelligence.",
      "about.studies": "I study programming, databases and development tools, and aim to apply what I learn at university to practical projects, focusing on documentation, requirements and the experience of the people using each solution.",
      "about.communication": "My experience as a medical interpreter in Portuguese and English involves technical communication and real-time problem solving. I am looking for an internship to develop practical experience and contribute to technology teams.",
      "skills.eyebrow": "Knowledge in practice",
      "skills.title": "Technologies and skills",
      "skills.description": "Technologies and knowledge I use in my studies and projects, with an ongoing focus on learning.",
      "skills.frontend.title": "Frontend",
      "skills.programming.title": "Programming and data",
      "skills.programming.logic": "Programming logic",
      "skills.tools.title": "Development tools",
      "skills.engineering.title": "Software Engineering",
      "skills.engineering.elicitation": "Requirements elicitation",
      "skills.engineering.documentation": "Requirements documentation",
      "skills.engineering.agile": "Agile methodologies",
      "skills.engineering.stories": "User stories",
      "skills.design.title": "Design and UX",
      "skills.design.prototyping": "Prototyping",
      "skills.design.usability": "Usability testing",
      "skills.ai.title": "Artificial Intelligence",
      "skills.ai.prompt": "Prompt engineering",
      "skills.ai.generative": "Generative AI",
      "skills.ai.assisted": "AI-assisted programming",
      "projects.eyebrow": "Projects and studies",
      "projects.title": "Selected projects",
      "projects.description": "Development projects, university coursework and independent studies.",
      "projects.filterLabel": "Filter projects by category",
      "projects.filters.all": "All",
      "projects.filters.web": "Web Development",
      "projects.filters.software-ux": "Software Engineering and UX",
      "projects.filters.tools": "Tools",
      "projects.filters.studies-ai": "Studies and AI",
      "projects.filterNote": "All projects are available below. Filters require JavaScript.",
      "projects.countOne": "{count} project displayed.",
      "projects.countOther": "{count} projects displayed.",
      "projects.empty": "No projects in this category.",
      "projects.kurio.imageAlt": "Cropped screenshot of Kurio showing its hero section and NFT catalog.",
      "projects.kurio.visualPlaceholder": "Actual Kurio screenshot · cropped desktop catalog.",
      "projects.kurio.featured": "Featured project",
      "projects.kurio.title": "Kurio: NFT Marketplace",
      "projects.kurio.category": "Web Development",
      "projects.kurio.description": "An NFT marketplace built for a Jungle Gaming frontend technical challenge. It includes a catalog, search, filters, favorites, a persistent cart, simulated checkout, integration with mock APIs and automated tests.",
      "projects.kurio.simulationNote": "Payments, accounts and wallet connections are simulated.",
      "projects.kurio.repositoryLink": "View the Kurio: NFT Marketplace repository",
      "projects.kurio.demoLink": "Try the Kurio: NFT Marketplace demo",
      "projects.ccu.title": "CCU institutional website",
      "projects.ccu.category": "Web Development",
      "projects.ccu.imageAlt": "Cropped visual reference for CCU from the project's repository.",
      "projects.ccu.visualPlaceholder": "Visual reference from the CCU repository · cropped screen.png.",
      "projects.ccu.description": "An institutional website presenting information about the organization, its activities, calendar, location and contact channels.",
      "projects.ccu.technologiesPending": "HTML, CSS, JavaScript and Tailwind CSS.",
      "projects.ccu.repositoryLink": "View the CCU website repository",
      "projects.jogaai.title": "JogaAí",
      "projects.jogaai.category": "Software Engineering and UX",
      "projects.jogaai.description": "A university project for an app that connects players and helps organize team sports matches. It involves prototyping, user experience, requirements elicitation and software modeling.",
      "projects.jogaai.tech.requirements": "Requirements Engineering",
      "projects.dotfiles.title": "Dotfiles",
      "projects.dotfiles.category": "Tools",
      "projects.dotfiles.description": "Personal Linux environment configurations, including Bash customization, tmux setup and an installation script for reproducing the development environment.",
      "projects.dotfiles.repositoryLink": "View the Dotfiles repository",
      "projects.missing-semester.title": "MIT: The Missing Semester",
      "projects.missing-semester.category": "Studies and AI",
      "projects.missing-semester.description": "A repository of independent study notes and exercises from The Missing Semester of Your CS Education, covering command-line tools, development environments, debugging and performance analysis.",
      "projects.missing-semester.studyNote": "Independent study in progress, with no formal academic affiliation with MIT.",
      "projects.missing-semester.tech.dev-tools": "Development tools",
      "projects.missing-semester.repositoryLink": "View the MIT: The Missing Semester study repository",
      "projects.prompt-engineering.title": "Prompt Engineering and AI Applications",
      "projects.prompt-engineering.category": "Studies and AI",
      "projects.prompt-engineering.visualTitle": "Prompt / AI",
      "projects.prompt-engineering.description": "A repository of university coursework on designing and evaluating prompts, tokenization, context and AI-assisted programming.",
      "projects.prompt-engineering.tech.generative": "Generative AI",
      "projects.prompt-engineering.repositoryLink": "View the Prompt Engineering and AI Applications repository",
      "experience.eyebrow": "Professional background",
      "experience.title": "Professional experience",
      "experience.interpreter.title": "Medical Interpreter — Portuguese and English",
      "experience.interpreter.responsibility1": "Technical communication in an international environment.",
      "experience.interpreter.responsibility2": "Bilingual interpretation.",
      "experience.interpreter.responsibility3": "Real-time problem solving.",
      "experience.support.title": "Call Center Operator",
      "experience.support.responsibility1": "Customer service and user support.",
      "experience.support.responsibility2": "Updating systems.",
      "experience.support.responsibility3": "Maintaining records.",
      "education.eyebrow": "Continuous learning",
      "education.title": "Education",
      "education.degree": "Bachelor's Degree in Software Engineering",
      "education.institution": "Centro Universitário do Distrito Federal — UDF.",
      "education.present": " — Present",
      "education.additionalTitle": "Additional studies",
      "education.independentDescription": "Independent study of development tools.",
      "education.independentStatus": "In progress. No formal academic affiliation with MIT.",
      "education.languagesTitle": "Languages",
      "education.portuguese": "Portuguese — Native.",
      "education.english": "English — C1 (Advanced).",
      "contact.eyebrow": "Contact",
      "contact.title": "Let's talk",
      "contact.description": "I am open to internships, projects and professional connections in technology.",
      "contact.copyButton": "Copy email address",
      "contact.copyNote": "You can also select the address and copy it manually, or open the email link.",
      "contact.copyPending": "Copying email…",
      "contact.copySuccessButton": "Email copied!",
      "contact.copySuccess": "Email address copied.",
      "contact.copyError": "Unable to copy the email address. Select it and copy it manually.",
      "contact.resumeButton": "Download résumé in Portuguese (PDF)",
      "footer.copyright": "© ",
      "footer.technology": "Built with HTML, CSS and JavaScript.",
      "footer.backToTop": "Back to top",
      "projects.kurio.technologiesTitle": "Technologies and skills",
      "projects.ccu.technologiesTitle": "Technologies and skills",
      "projects.jogaai.technologiesTitle": "Technologies and skills",
      "projects.dotfiles.technologiesTitle": "Technologies and skills",
      "projects.missing-semester.technologiesTitle": "Technologies and skills",
      "projects.prompt-engineering.technologiesTitle": "Technologies and skills",
      "projects.jogaai.visualPlaceholder": "Temporary representation · screenshot pending.",
      "projects.dotfiles.visualPlaceholder": "Temporary representation · screenshot pending.",
      "projects.missing-semester.visualPlaceholder": "Temporary representation · screenshot pending.",
      "projects.prompt-engineering.visualPlaceholder": "Temporary representation · screenshot pending."
    }
  };

  const storageKey = "portfolio-language";
  const supportedLanguages = Object.freeze(["pt-BR", "en"]);
  const translatedAttributes = ["alt", "aria-label", "title", "content"];
  let currentLanguage = "pt-BR";
  let initialized = false;

  // Register an English file here only after it has been supplied and validated.
  const resumes = {
    "pt-BR": {
      href: "assets/resume-pt.pdf",
      download: "curriculo-joao-pedro-pt.pdf",
      language: "pt-BR",
      labelSuffix: "resumeButton"
    }
  };

  function t(key, values = {}) {
    const text = translations[currentLanguage][key] || translations["pt-BR"][key];
    if (typeof text !== "string") return "";
    return text.replace(/\{(\w+)\}/g, (match, name) => (
      Object.hasOwn(values, name) ? String(values[name]) : match
    ));
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const text = t(element.dataset.i18n);
      // Only text leaves are replaced, preserving nested icons and links.
      if (text && element.childElementCount === 0) element.textContent = text;
    });
    translatedAttributes.forEach((attribute) => {
      document.querySelectorAll(`[data-i18n-${attribute}]`).forEach((element) => {
        const text = t(element.getAttribute(`data-i18n-${attribute}`));
        if (text) element.setAttribute(attribute, text);
      });
    });
    document.documentElement.lang = currentLanguage;
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.content = currentLanguage === "en" ? "en_US" : "pt_BR";
  }

  function updateLanguageControls() {
    document.querySelectorAll("[data-language]").forEach((button) => {
      const language = button.dataset.language;
      const selected = language === currentLanguage;
      const prefix = language === "pt-BR" ? "pt" : "en";
      const key = `language.${prefix}${selected ? "Current" : "Label"}`;
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute("data-i18n-aria-label", key);
      button.setAttribute("aria-label", t(key));
    });
  }

  function updateResumeLinks() {
    const resume = resumes[currentLanguage] || resumes["pt-BR"];
    document.querySelectorAll("[data-resume-link]").forEach((link) => {
      const section = link.dataset.i18n.split(".")[0];
      const key = `${section}.${resume.labelSuffix}`;
      link.href = resume.href;
      link.download = resume.download;
      link.hreflang = resume.language;
      link.dataset.i18n = key;
      const label = t(key);
      if (label) link.textContent = label;
    });
  }

  function setLanguage(language, persist = true) {
    if (!supportedLanguages.includes(language)) return false;
    currentLanguage = language;
    applyTranslations();
    updateLanguageControls();
    updateResumeLinks();
    if (persist) {
      try {
        window.localStorage.setItem(storageKey, language);
      } catch {
        // Storage may be blocked, full, or unavailable under file://.
      }
    }
    document.dispatchEvent(new CustomEvent("portfolio:languagechange", {
      detail: { language }
    }));
    return true;
  }

  function validateTranslations() {
    const issues = [];
    const keys = new Set([...Object.keys(translations["pt-BR"]), ...Object.keys(translations.en)]);
    keys.forEach((key) => {
      supportedLanguages.forEach((language) => {
        if (typeof translations[language][key] !== "string" || !translations[language][key].trim()) {
          issues.push(`${language}: missing or empty ${key}`);
        }
      });
    });
    document.querySelectorAll("*").forEach((element) => {
      Array.from(element.attributes).forEach(({ name, value }) => {
        if (name !== "data-i18n" && !name.startsWith("data-i18n-")) return;
        if (!keys.has(value)) issues.push(`HTML: missing ${value}`);
        if (name === "data-i18n" && element.childElementCount > 0) {
          issues.push(`HTML: nested text target ${value}`);
        }
        if (name.startsWith("data-i18n-") && !translatedAttributes.includes(name.slice(10))) {
          issues.push(`HTML: unsupported attribute ${name}`);
        }
      });
    });
    return { keys: keys.size, languages: [...supportedLanguages], issues };
  }

  function init() {
    if (initialized) return;
    let preferred = "pt-BR";
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (supportedLanguages.includes(saved)) preferred = saved;
    } catch {
      // The default language remains usable without storage.
    }
    setLanguage(preferred, false);
    const controls = document.querySelectorAll("[data-language]");
    controls.forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.language));
    });
    controls.forEach((button) => { button.disabled = false; });
    initialized = true;
    const coverage = validateTranslations();
    if (coverage.issues.length) console.warn("Translation coverage:", coverage.issues);
  }

  // One named integration point; the dictionary and internal state stay private.
  window.PortfolioI18n = Object.freeze({
    init, t, setLanguage, validateTranslations,
    getLanguage: () => currentLanguage
  });
})();
