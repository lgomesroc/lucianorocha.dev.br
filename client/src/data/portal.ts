export type Category = {
  slug: string;
  name: string;
  description: string;
  accent: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  date: string;
  minutes: number;
  sponsored?: boolean;
  featured?: boolean;
  number: string;
  body: string[];
};

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  status: string;
  number: string;
  problem: string;
  role: string;
  technologies: string;
  features: string;
  decisions: string;
  limits?: string;
  links: ExternalLink[];
};

export type ExternalLink = {
  label: string;
  url: string;
};

export type Entry = {
  title: string;
  text: string;
};

export const categories: Category[] = [
  {
    slug: "desenvolvimento",
    name: "Desenvolvimento",
    description: "Práticas, decisões e repertório para construir software com mais clareza.",
    accent: "01",
  },
  {
    slug: "carreira-em-ti",
    name: "Carreira em TI",
    description: "Trabalho sustentável, aprendizado contínuo e escolhas conscientes na tecnologia.",
    accent: "02",
  },
  {
    slug: "ferramentas-e-tecnologia",
    name: "Ferramentas e tecnologia",
    description: "Ferramentas, ideias e movimentos que mudam a forma de trabalhar.",
    accent: "03",
  },
];

export const articles: Article[] = [
  {
    slug: "pensar-melhor-antes-de-escrever-codigo",
    title: "Como pensar melhor antes de escrever código",
    excerpt: "Boas decisões de software começam antes do editor aberto. Um guia prático para transformar contexto em próximos passos.",
    category: "Desenvolvimento",
    categorySlug: "desenvolvimento",
    date: "28 nov 2026",
    minutes: 7,
    featured: true,
    number: "01",
    body: [
      "Escrever código é uma parte visível do trabalho de desenvolvimento. Antes dela existe um conjunto de decisões que define o que vale a pena construir, quais riscos precisam ser reduzidos e como o time vai reconhecer que chegou a uma boa solução.",
      "Uma boa preparação não significa tentar prever cada detalhe. Significa criar um mapa pequeno o bastante para orientar a primeira versão e flexível o bastante para aprender com o uso real.",
      "Comece nomeando o problema com as palavras de quem será afetado por ele. Depois, escreva o que ficará diferente quando a solução estiver funcionando. Essa sequência separa intenção de implementação e evita que uma ferramenta conhecida dite a resposta antes da pergunta estar clara.",
      "Na prática, três perguntas ajudam: qual é o menor fluxo que comprova a ideia? Onde está a decisão difícil? E qual evidência faria você mudar de direção? O resultado não é um documento pesado, mas um acordo de trabalho que reduz retrabalho.",
    ],
  },
  {
    slug: "documentacao-que-ajuda-o-time-a-andar",
    title: "Documentação que ajuda o time a andar",
    excerpt: "Documentar não é criar um arquivo para ser esquecido. É tornar decisões importantes fáceis de encontrar, entender e revisar.",
    category: "Desenvolvimento",
    categorySlug: "desenvolvimento",
    date: "24 nov 2026",
    minutes: 5,
    number: "02",
    body: [
      "A melhor documentação é a que aparece no momento em que uma decisão precisa ser compartilhada. Ela não tenta registrar tudo: registra o que evita uma nova discussão ou uma nova investigação.",
      "Um bom começo é separar contexto, decisão e consequências. Essa estrutura curta ajuda quem chega depois a entender não só o que foi escolhido, mas por que a escolha fazia sentido naquele momento.",
      "Quando o documento pede revisão, a conversa fica mais objetiva. Em vez de discutir preferências abstratas, o time pode revisar premissas, riscos e sinais que indicariam uma mudança.",
    ],
  },
  {
    slug: "carreira-tecnica-sem-corrida-infinita",
    title: "Carreira técnica sem uma corrida infinita",
    excerpt: "Evoluir em tecnologia não precisa significar perseguir toda novidade. Um modelo simples para escolher o próximo aprendizado.",
    category: "Carreira em TI",
    categorySlug: "carreira-em-ti",
    date: "19 nov 2026",
    minutes: 6,
    number: "03",
    body: [
      "A sensação de estar sempre atrasado é comum em tecnologia porque o campo produz novidades em uma velocidade maior do que qualquer pessoa consegue acompanhar.",
      "Uma carreira sustentável precisa de direção, não de cobertura total. Escolha uma capacidade central, procure problemas reais para praticá-la e mantenha uma pequena margem para explorar assuntos que despertam curiosidade.",
      "O registro do que você aprendeu também importa. Projetos, decisões e explicações bem escritas criam um histórico de evolução mais confiável do que uma lista infinita de cursos.",
    ],
  },
  {
    slug: "ferramentas-devem-reduzir-friccao",
    title: "Ferramentas devem reduzir fricção, não criar cerimônia",
    excerpt: "Uma ferramenta só é boa quando deixa o trabalho mais compreensível. Critérios para avaliar o que merece entrar no seu fluxo.",
    category: "Ferramentas e tecnologia",
    categorySlug: "ferramentas-e-tecnologia",
    date: "12 nov 2026",
    minutes: 4,
    number: "04",
    body: [
      "A ferramenta certa não é a mais comentada nem a que tem a maior lista de recursos. É a que reduz uma fricção recorrente sem aumentar o custo cognitivo do restante do trabalho.",
      "Antes de adotar algo, observe onde o processo quebra: informação se perde, uma tarefa repete passos manuais ou o time não consegue enxergar o estado do trabalho? A resposta ajuda a comparar soluções pelo problema, não pela novidade.",
      "Também vale definir um momento de revisão. Ferramentas entram com facilidade e saem com dificuldade; um pequeno ritual de avaliação evita acumular camadas que ninguém mais consegue explicar.",
    ],
  },
];

const projectRole = "Projeto próprio, desenvolvido por mim com apoio de IA. Revisei o código.";

export const projects: Project[] = [
  {
    slug: "ti-vagas",
    name: "TI Vagas",
    eyebrow: "Oportunidades",
    description: "Portal que reúne e filtra vagas júnior de tecnologia coletadas em diferentes fontes.",
    status: "Em destaque",
    number: "01",
    problem: "Vagas júnior de TI ficam espalhadas em várias plataformas e misturadas com anúncios incompatíveis.",
    role: projectRole,
    technologies: "PHP 8.3, Laravel 13, PostgreSQL, Blade, Tailwind CSS, Vite, Node.js, Playwright, GitHub Actions e Render.",
    features: "Coleta em várias plataformas, filtro por área e senioridade, busca, regionalização, verificação de links de candidatura e instalação como aplicativo (PWA).",
    decisions: "Um adaptador por fonte de vagas; coleta em filas; identificação de duplicatas principalmente pela URL de candidatura; localização validada no servidor.",
    links: [
      { label: "Código no GitHub", url: "https://github.com/lgomesroc/ti-vagas" },
      { label: "Acessar o projeto", url: "https://ti-vagas.lucianorocha.dev.br" },
    ],
  },
  {
    slug: "bustrack",
    name: "BusTrack",
    eyebrow: "Mobilidade",
    description: "Gestão de transporte de passageiros com C#/.NET, Angular e MongoDB.",
    status: "Projeto",
    number: "02",
    problem: "Centralizar a gestão do transporte de passageiros: veículos, motoristas, rotas, passageiros e viagens.",
    role: projectRole,
    technologies: "C#, .NET 10, ASP.NET Core, Angular, TypeScript, MongoDB, Docker, GitHub Actions e Render.",
    features: "Gestão de ônibus, motoristas, rotas, passageiros, viagens e contas de usuário.",
    decisions: "Autenticação JWT; senhas com BCrypt; perfis USER e ADMIN, com edição e exclusão de registros operacionais restritas ao administrador; projetos separados por responsabilidade; deploy após o CI, com verificação de disponibilidade.",
    links: [
      { label: "Código no GitHub", url: "https://github.com/lgomesroc/BusTrack" },
      { label: "Acessar o projeto", url: "https://bustrack-frontend-2cbs.onrender.com" },
      { label: "Status da API", url: "https://bustrack-8yuy.onrender.com/api/Health" },
    ],
  },
  {
    slug: "bustrack-go",
    name: "BusTrack-Go",
    eyebrow: "Mobilidade",
    description: "Gerenciamento de transporte urbano com API em Go, Vue.js e Oracle Database.",
    status: "Projeto",
    number: "03",
    problem: "Organizar ônibus, linhas e viagens do transporte urbano.",
    role: projectRole,
    technologies: "Go, Vue 3, JavaScript, Oracle Database, Docker, GitHub Actions e Render.",
    features: "Cadastro, consulta, edição e exclusão de ônibus; cadastro de linhas; registro de viagens; média de passageiros por linha.",
    decisions: "Uso da biblioteca padrão do Go; camada Repository para a persistência; sem camada Service, pela baixa complexidade das operações; testes dos handlers com repositório falso.",
    links: [
      { label: "Código no GitHub", url: "https://github.com/lgomesroc/Bus-track-go" },
      { label: "Acessar o projeto", url: "https://bus-track-go-frontend.onrender.com/" },
    ],
  },
  {
    slug: "matchcv",
    name: "MatchCV",
    eyebrow: "Carreira",
    description: "Análise de compatibilidade entre currículo e descrição de vaga com apoio de IA.",
    status: "Projeto",
    number: "04",
    problem: "Entender a compatibilidade entre um currículo e uma vaga, incluindo requisitos sem evidência e lacunas.",
    role: projectRole,
    technologies: "Python, FastAPI, Angular, TypeScript, SQL Server, Docker Compose, pytest, Playwright e GitHub Actions.",
    features: "Envio de currículo em PDF, DOC, DOCX ou texto; análise de requisitos e lacunas; sugestões de melhoria; autenticação e cota mensal.",
    decisions: "Processamento assíncrono com fila no banco; provedor de IA alternativo em falhas elegíveis; criptografia do conteúdo na fila; módulos separados por responsabilidade.",
    links: [
      { label: "Código no GitHub", url: "https://github.com/lgomesroc/MatchCV" },
      { label: "Acessar o projeto", url: "https://matchcv-frontend-020d.onrender.com" },
    ],
  },
  {
    slug: "cloud-energy-monitor",
    name: "Cloud Energy Monitor",
    eyebrow: "Monitoramento",
    description: "Estudo de arquitetura serverless para leituras de consumo de energia.",
    status: "Estudo",
    number: "05",
    problem: "Registrar e consultar leituras de consumo de energia por dispositivo.",
    role: projectRole,
    technologies: "TypeScript, Node.js, Express, AWS CDK, Lambda, API Gateway, SQS, DynamoDB Local, Vitest e GitHub Actions.",
    features: "Consulta de leituras, validação e envio de novas leituras para uma fila, e consumidor que valida as mensagens e registra logs.",
    decisions: "Service e Repository reaproveitados entre Express e Lambda; fila para desacoplar o recebimento; infraestrutura definida como código.",
    limits: "Projeto de estudo, sem implantação na AWS. A entrega contínua é simulada e o consumidor da fila ainda não grava as leituras no banco.",
    links: [
      { label: "Código no GitHub", url: "https://github.com/lgomesroc/cloud-energy-monitor" },
    ],
  },
  {
    slug: "service-flow-api",
    name: "Service Flow API",
    eyebrow: "Suporte técnico",
    description: "API REST para registrar e acompanhar chamados de suporte técnico.",
    status: "Projeto",
    number: "06",
    problem: "Registrar chamados de suporte técnico e controlar a evolução de cada um.",
    role: projectRole,
    technologies: "Java 21, Spring Boot 4, Spring Security, JWT, PostgreSQL, React, Docker, GitHub Actions, Render e Neon.",
    features: "Cadastro e login, criação e atualização de chamados, controle de status, paginação, ordenação e documentação com Swagger.",
    decisions: "Arquitetura em camadas com DTOs; transições de status validadas no serviço; sem rota de exclusão, para preservar o histórico.",
    links: [
      { label: "Código no GitHub", url: "https://github.com/lgomesroc/serviceflow-api" },
      { label: "Acessar o projeto", url: "https://serviceflow-frontend-bmyj.onrender.com" },
      { label: "Documentação Swagger", url: "https://serviceflow-api-a9jk.onrender.com/swagger-ui/index.html" },
    ],
  },
];

export const siteDescription = "Portfólio e publicação de Luciano Rocha, desenvolvedor júnior com foco em backend: projetos, trajetória e artigos sobre tecnologia.";

export const contactEmail: string = "";

export const profileLinks: ExternalLink[] = [
  { label: "GitHub", url: "https://github.com/lgomesroc" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/lgomesroc/" },
  { label: "Newsletter Assuntos de Programação", url: "https://www.linkedin.com/newsletters/assuntos-de-programa%C3%A7%C3%A3o-7002440821278953472/" },
];

export const experiences: Entry[] = [
  { title: "Justiça Federal, pela PC Service · dez/2025 – atual", text: "Suporte técnico." },
  { title: "PC Service · jun/2025 – nov/2025", text: "Suporte N2, com atendimento ao call center e a pessoas de setores da PC Service e da Montreal." },
  { title: "Atento · Field Service N2 · ago/2017 – jul/2019", text: "Atendimento de incidentes, monitoramento com ferramentas como Zabbix, uso de PowerShell e acompanhamento de SLAs." },
];

export const education: Entry[] = [
  { title: "Tecnólogo em Análise e Desenvolvimento de Sistemas · jul/2023 – dez/2025", text: "UniFAVIP Wyden." },
];

export const skills: Entry[] = [
  { title: "Backend", text: "PHP, Laravel, C#, .NET, APIs REST e autenticação JWT." },
  { title: "Bancos de dados", text: "PostgreSQL e MySQL." },
  { title: "Práticas", text: "Arquitetura de software, separação de responsabilidades, padrões de projeto e testes automatizados." },
  { title: "Versionamento e entrega", text: "Git, GitHub, GitHub Actions e CI/CD." },
  { title: "Suporte e infraestrutura", text: "Atendimento de incidentes, monitoramento com Zabbix, PowerShell e SLAs." },
  { title: "Também usados em projetos", text: "Java, Spring Boot, Python, FastAPI, Go, TypeScript, Node.js, Angular, Vue, React, MongoDB, SQL Server, Oracle, DynamoDB, Docker e AWS CDK." },
];

export function findArticle(slug?: string) {
  return articles.find(article => article.slug === slug);
}

export function findProject(slug?: string) {
  return projects.find(project => project.slug === slug);
}

export function findCategory(slug?: string) {
  return categories.find(category => category.slug === slug);
}
