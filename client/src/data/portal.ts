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

export const projects: Project[] = [
  { slug: "ti-vagas", name: "TI Vagas", eyebrow: "Oportunidades", description: "Projeto independente apresentado nesta vitrine. A descrição detalhada será preenchida pelo proprietário.", status: "Em destaque", number: "01" },
  { slug: "matchcv", name: "MatchCV", eyebrow: "Carreira", description: "Projeto independente apresentado nesta vitrine. A descrição detalhada será preenchida pelo proprietário.", status: "Projeto", number: "02" },
  { slug: "bustrack", name: "BusTrack", eyebrow: "Mobilidade", description: "Projeto independente apresentado nesta vitrine. A descrição detalhada será preenchida pelo proprietário.", status: "Projeto", number: "03" },
  { slug: "cloud-energy-monitor", name: "Cloud Energy Monitor", eyebrow: "Monitoramento", description: "Projeto independente apresentado nesta vitrine. A descrição detalhada será preenchida pelo proprietário.", status: "Projeto", number: "04" },
  { slug: "service-flow-api", name: "Service Flow API", eyebrow: "Infraestrutura", description: "Projeto independente apresentado nesta vitrine. A descrição detalhada será preenchida pelo proprietário.", status: "Projeto", number: "05" },
];

export const siteDescription = "Uma publicação independente sobre tecnologia, desenvolvimento de software, carreira em TI e inovação.";

export function findArticle(slug?: string) {
  return articles.find(article => article.slug === slug);
}

export function findProject(slug?: string) {
  return projects.find(project => project.slug === slug);
}

export function findCategory(slug?: string) {
  return categories.find(category => category.slug === slug);
}
