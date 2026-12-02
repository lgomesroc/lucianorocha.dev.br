import { ArrowLeft, ArrowUpRight, Check, LockKeyhole, Mail, Send, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link, useLocation } from "wouter";
import { articles, categories, contactEmail, education, experiences, findArticle, findCategory, findProject, profileLinks, projects, siteDescription, skills, type Entry, type ExternalLink } from "@/data/portal";
import { ArticleCard, AdSlot, PageIntro, PortalShell, ProjectCard, Prose, SectionHeading, SearchField, usePageMeta } from "@/components/portal/PortalShell";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

function ContentBlock({ eyebrow, title, entries }: { eyebrow: string; title: string; entries: Entry[] }) {
  return <section className="section container about-grid"><div><SectionHeading eyebrow={eyebrow} title={title} /></div><div className="format-list">{entries.map(entry => <div key={entry.title}><strong>{entry.title}</strong><p>{entry.text}</p></div>)}</div></section>;
}

function ExternalLinks({ links }: { links: ExternalLink[] }) {
  return <div className="hero-actions">{links.map(link => <a key={link.url} href={link.url} className="text-link" target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={16} /></a>)}</div>;
}

export function HomePage() {
  usePageMeta("LucianoRocha.dev.br — Tecnologia com mais contexto", siteDescription);
  const featured = articles[0];
  return <PortalShell>
    <main>
      <section className="hero container">
        <div className="hero-copy"><span className="eyebrow accent-label">Publicação independente · 2026</span><h1>Tecnologia com mais <em>contexto.</em><br />Código com mais clareza.</h1><p>Sou Luciano Rocha, desenvolvedor júnior com foco em backend. Venho do suporte técnico e da infraestrutura e construo projetos com APIs, bancos de dados e aplicações web.</p><div className="hero-actions"><Link href="/blog" className="button button-primary">Explorar os artigos <ArrowUpRight size={17} /></Link><Link href="/sobre" className="button button-quiet">Conhecer minha trajetória <ArrowUpRight size={17} /></Link></div></div>
        <div className="hero-art" aria-hidden="true"><div className="hero-art-grid" /><div className="hero-art-bracket">[<span>·</span>]</div><div className="hero-art-caption">Ponto de vista<br />em construção</div><div className="hero-art-index">01 / 04</div></div>
      </section>
      <div className="container hero-rule"><span>Notas sobre construir melhor</span><span>Scroll para explorar ↓</span></div>
      <section className="section container featured-section"><SectionHeading eyebrow="Em destaque" title="Uma ideia para levar com você" href={`/artigo/${featured.slug}`} linkLabel="Ler a matéria" /><ArticleCard article={featured} featured /></section>
      <section className="section section-tint"><div className="container"><SectionHeading eyebrow="Últimas publicações" title="Do caderno editorial" href="/blog" /><div className="article-grid">{articles.slice(1, 4).map(article => <ArticleCard key={article.slug} article={article} />)}</div></div></section>
      <section className="section container categories-section"><SectionHeading eyebrow="Trilhas" title="Escolha um ponto de partida" /><div className="category-list">{categories.map(category => <Link href={`/categoria/${category.slug}`} className="category-row" key={category.slug}><span className="article-number">{category.accent}</span><div><h3>{category.name}</h3><p>{category.description}</p></div><ArrowUpRight size={20} /></Link>)}</div></section>
      <section className="section section-navy"><div className="container"><SectionHeading eyebrow="Projetos independentes" title="Ideias que saíram do papel" href="/projetos" /><div className="project-grid">{projects.slice(0, 3).map(project => <ProjectCard key={project.slug} project={project} />)}</div></div></section>
      <section className="section container home-commercial"><div><span className="eyebrow accent-label">Para empresas e marcas</span><h2>Vamos criar uma conversa que faça sentido?</h2><p>Formatos de parceria, conteúdo patrocinado e espaços publicitários pensados para respeitar a experiência de leitura.</p></div><Link href="/parcerias" className="button button-outline">Conhecer parcerias <ArrowUpRight size={17} /></Link></section>
    </main>
  </PortalShell>;
}

export function BlogPage() {
  usePageMeta("Blog — LucianoRocha.dev.br", "Artigos sobre desenvolvimento, carreira em TI, ferramentas e tecnologia.");
  const [query, setQuery] = useState("");
  const filtered = articles.filter(article => `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(query.toLowerCase()));
  return <PortalShell><main><PageIntro eyebrow="Caderno editorial" title="Artigos" intro="Ideias práticas para construir software, cuidar da carreira e escolher melhor as ferramentas que entram no seu dia a dia."><SearchField value={query} onChange={setQuery} /></PageIntro><section className="section container"><div className="filter-line"><span>{filtered.length} {filtered.length === 1 ? "publicação" : "publicações"}</span><div className="category-pills"><Link href="/blog" className="pill active">Todos</Link>{categories.map(category => <Link key={category.slug} href={`/categoria/${category.slug}`} className="pill">{category.name}</Link>)}</div></div><div className="article-grid article-grid-wide">{filtered.map(article => <ArticleCard key={article.slug} article={article} />)}</div>{filtered.length === 0 && <div className="empty-state"><span className="eyebrow">Nada encontrado</span><h2>Experimente outra busca.</h2><p>O conteúdo deste caderno ainda está crescendo.</p></div>}</section></main></PortalShell>;
}

export function CategoryPage({ slug }: { slug?: string }) {
  const category = findCategory(slug);
  const categoryArticles = articles.filter(article => article.categorySlug === slug);
  usePageMeta(category ? `${category.name} — LucianoRocha.dev.br` : "Categoria — LucianoRocha.dev.br", category?.description ?? siteDescription);
  if (!category) return <NotFoundPage />;
  return <PortalShell><main><PageIntro eyebrow="Trilha editorial" title={category.name} intro={category.description}><span className="large-index">{category.accent}</span></PageIntro><section className="section container"><div className="article-grid article-grid-wide">{categoryArticles.map(article => <ArticleCard key={article.slug} article={article} />)}</div></section></main></PortalShell>;
}

export function ArticlePage({ slug }: { slug?: string }) {
  const article = findArticle(slug);
  usePageMeta(article ? `${article.title} — LucianoRocha.dev.br` : "Artigo — LucianoRocha.dev.br", article?.excerpt ?? siteDescription);
  if (!article) return <NotFoundPage />;
  const related = articles.filter(item => item.slug !== article.slug && item.categorySlug === article.categorySlug).slice(0, 2);
  return <PortalShell><main><article className="article-page"><div className="container article-header"><Link href="/blog" className="back-link"><ArrowLeft size={16} /> Voltar aos artigos</Link><div className="article-header-grid"><div><span className="eyebrow accent-label">{article.category}</span><h1>{article.title}</h1><p className="article-lead">{article.excerpt}</p><div className="article-meta"><span>{article.date}</span><span>·</span><span>{article.minutes} min de leitura</span></div></div><div className="article-index">{article.number}<span>LEITURA</span></div></div><div className="article-visual"><span className="visual-grid" /><span className="visual-word">IDEIA<br />EM<br /><i>FLUXO</i></span><span className="visual-caption">LucianoRocha.dev.br / {article.category}</span></div></div><div className="container article-layout"><div><Prose paragraphs={article.body} /><div className="article-signature"><span className="wordmark-mark">[<i>·</i>]</span><div><strong>Luciano Rocha</strong><span>Publicação independente</span></div></div></div><aside className="article-aside"><AdSlot label="Leitura sem interrupção" /><div className="aside-block"><span className="eyebrow">Nesta trilha</span><Link href={`/categoria/${article.categorySlug}`}>{article.category}<ArrowUpRight size={15} /></Link></div></aside></div></article><section className="section section-tint"><div className="container"><SectionHeading eyebrow="Continue lendo" title="Mais nesta trilha" href="/blog" /> <div className="article-grid">{related.map(item => <ArticleCard key={item.slug} article={item} />)}</div></div></section></main></PortalShell>;
}

export function ProjectsPage() {
  usePageMeta("Projetos — LucianoRocha.dev.br", "Projetos de Luciano Rocha: problema, tecnologias, funcionalidades e decisões técnicas.");
  return <PortalShell><main><PageIntro eyebrow="Caderno de projetos" title="Ideias em construção" intro="Projetos próprios e de portfólio, com o problema abordado, as tecnologias, as decisões técnicas e o código no GitHub."><span className="large-index">06</span></PageIntro><section className="section section-navy"><div className="container"><div className="project-grid project-grid-wide">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div></div></section></main></PortalShell>;
}

export function ProjectPage({ slug }: { slug?: string }) {
  const project = findProject(slug);
  usePageMeta(project ? `${project.name} — Projetos — LucianoRocha.dev.br` : "Projeto — LucianoRocha.dev.br", project?.description ?? siteDescription);
  if (!project) return <NotFoundPage />;
  return <PortalShell><main><section className="project-detail container"><Link href="/projetos" className="back-link"><ArrowLeft size={16} /> Voltar aos projetos</Link><div className="project-detail-grid"><div><span className="eyebrow accent-label">{project.eyebrow} / {project.number}</span><h1>{project.name}</h1><p className="article-lead">{project.description}</p><span className="status-badge">{project.status}</span></div><div className="project-detail-visual"><span>{project.number}</span><small>PROJECT / {project.name.toUpperCase()}</small></div></div><ExternalLinks links={project.links} /></section><ContentBlock eyebrow="Detalhes técnicos" title="Sobre o projeto" entries={[{ title: "Problema", text: project.problem }, { title: "Minha participação", text: project.role }, { title: "Tecnologias", text: project.technologies }, { title: "Principais funcionalidades", text: project.features }, { title: "Decisões técnicas", text: project.decisions }, ...(project.limits ? [{ title: "Estado atual", text: project.limits }] : [])]} /></main></PortalShell>;
}

export function AboutPage() {
  usePageMeta("Sobre Luciano Rocha — LucianoRocha.dev.br", "Apresentação, trajetória, formação e conhecimentos técnicos de Luciano Rocha.");
  return <PortalShell><main><PageIntro eyebrow="O ponto de vista" title="Sobre mim" intro="Sou Luciano Rocha, tecnólogo em Análise e Desenvolvimento de Sistemas e desenvolvedor júnior com foco em backend e conhecimentos full stack."><span className="large-index">LR</span></PageIntro><section className="section container about-grid"><div className="about-statement"><span className="eyebrow accent-label">Uma publicação com identidade própria</span><h2>Menos ruído.<br /><em>Mais contexto.</em></h2></div><div className="prose"><p>Estou direcionando minha carreira para o desenvolvimento de software. Minha maior experiência prática é com PHP e C#/.NET, e meus projetos mostram como construo aplicações e APIs e busco soluções técnicas.</p><p>Também tenho trajetória em suporte técnico e infraestrutura, e hoje atuo com suporte na Justiça Federal. Essa vivência desenvolveu minha capacidade de investigar incidentes, entender sistemas e buscar a causa dos problemas.</p><p>Neste site reúno meus projetos e artigos sobre desenvolvimento, carreira e ferramentas.</p><Link href="/contato" className="text-link">Entrar em contato <ArrowUpRight size={16} /></Link></div></section><ContentBlock eyebrow="Trajetória em tecnologia" title="Experiência em suporte e infraestrutura" entries={experiences} /><ContentBlock eyebrow="Formação" title="Base acadêmica" entries={education} /><ContentBlock eyebrow="Conhecimentos" title="Tecnologias e práticas" entries={skills} /><section className="section container"><SectionHeading eyebrow="Onde me encontrar" title="Código e contato" href="/projetos" linkLabel="Ver projetos" /><ExternalLinks links={profileLinks} /></section><section className="section section-navy"><div className="container manifesto"><span className="eyebrow">Manifesto editorial</span><h2>Construir bem também é saber o que não precisa ser construído agora.</h2></div></section></main></PortalShell>;
}

export function PartnershipsPage() {
  usePageMeta("Parcerias e publicidade — LucianoRocha.dev.br", "Formatos comerciais e parcerias editoriais do portal LucianoRocha.dev.br.");
  return <PortalShell><main><PageIntro eyebrow="Para marcas e empresas" title="Parcerias que respeitam a leitura" intro="O portal está preparado para receber publicidade, patrocínios e colaborações comerciais identificadas com transparência."><span className="large-index">AD</span></PageIntro><section className="section container partnership-grid"><div><span className="eyebrow accent-label">Formatos possíveis</span><div className="format-list"><div><strong>Conteúdo patrocinado</strong><p>Artigos e materiais identificados editorialmente, com briefing e aprovação combinados.</p></div><div><strong>Banners de patrocinador</strong><p>Espaços responsivos em posições configuráveis, sem interferir na leitura.</p></div><div><strong>Presença de marca</strong><p>Projetos especiais a definir conforme o objetivo e o contexto da parceria.</p></div></div></div><div className="contact-card"><span className="eyebrow">Vamos conversar</span><h2>Tem uma ideia de parceria?</h2><p>Envie um resumo da sua empresa e do que você gostaria de construir.</p><Link href="/contato" className="button button-primary">Falar sobre parceria <ArrowUpRight size={17} /></Link></div></section><section className="section container"><AdSlot label="Espaço reservado para banner de patrocinador" /></section></main></PortalShell>;
}

export function ContactPage() {
  usePageMeta("Contato — LucianoRocha.dev.br", "Entre em contato com LucianoRocha.dev.br.");
  const [sent, setSent] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (contactEmail) {
      const data = new FormData(event.currentTarget);
      const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`Contato pelo site: ${data.get("subject")}`)}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  };
  return <PortalShell><main><PageIntro eyebrow="Fale comigo" title="Vamos trocar uma ideia" intro="Para oportunidades, projetos, conteúdo ou parcerias, fale comigo pelos canais desta página."><Mail size={42} strokeWidth={1.2} /></PageIntro><section className="section container contact-layout"><form className="contact-form" onSubmit={handleSubmit}><label>Seu nome<input required name="name" placeholder="Como posso chamar você?" /></label><label>Seu e-mail<input required type="email" name="email" placeholder="voce@empresa.com" /></label><label>Assunto<select name="subject" defaultValue="oportunidade"><option value="oportunidade">Oportunidade profissional</option><option value="parceria">Parceria e publicidade</option><option value="conteudo">Conteúdo editorial</option><option value="projeto">Projeto</option><option value="outro">Outro assunto</option></select></label><label>Mensagem<textarea required name="message" rows={6} placeholder="Conte um pouco mais..." /></label><button className="button button-primary" type="submit">Enviar mensagem <Send size={16} /></button>{sent && <p className="form-success"><Check size={16} /> {contactEmail ? "Abrindo seu aplicativo de e-mail para concluir o envio." : "O envio por este formulário ainda não está ativo. Fale comigo pelo LinkedIn."}</p>}</form><aside className="contact-aside"><span className="eyebrow accent-label">Antes de enviar</span><h2>Clareza primeiro.</h2><p>Quanto mais contexto você compartilhar, melhor será a resposta. </p><div className="contact-aside-rule" /><div className="footer-links"><span className="eyebrow">Canais profissionais</span>{profileLinks.slice(0, 2).map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div></aside></section></main></PortalShell>;
}

export function LegalPage({ type }: { type: "privacy" | "cookies" | "terms" }) {
  const content = type === "privacy" ? { title: "Política de Privacidade", eyebrow: "Transparência", intro: "Esta página será atualizada com as práticas reais de coleta, uso, armazenamento e exclusão de dados do portal." } : type === "cookies" ? { title: "Política de Cookies", eyebrow: "Transparência", intro: "Esta página documentará os cookies e tecnologias de medição realmente habilitados no portal." } : { title: "Termos de Uso", eyebrow: "Transparência", intro: "Esta página reunirá as condições de uso do conteúdo, das páginas e dos formulários do portal." };
  usePageMeta(`${content.title} — LucianoRocha.dev.br`, content.intro);
  return <PortalShell><main><PageIntro eyebrow={content.eyebrow} title={content.title} intro={content.intro}><span className="large-index">{type === "privacy" ? "01" : type === "cookies" ? "02" : "03"}</span></PageIntro><section className="section container legal-copy"><div className="notice-box"><ShieldCheck size={19} /><p>Texto legal pendente de validação e preenchimento pelo proprietário. Nenhuma política específica é inventada nesta primeira versão.</p></div><h2>Próxima atualização</h2><p>O conteúdo definitivo será inserido no painel administrativo antes da publicação pública, com revisão das ferramentas de analytics, contatos e publicidade efetivamente utilizadas.</p></section></main></PortalShell>;
}

export function AdminPage() {
  usePageMeta("Administração — LucianoRocha.dev.br", "Área administrativa do portal LucianoRocha.dev.br.");
  const auth = useAuth({ redirectOnUnauthenticated: true, redirectPath: "/admin" });
  const isAdmin = auth.user?.role === "admin";
  const adminArticles = trpc.admin.articles.list.useQuery(undefined, { enabled: isAdmin });
  const utils = trpc.useUtils();
  const createArticle = trpc.admin.articles.create.useMutation({ onSuccess: () => { utils.admin.articles.list.invalidate(); setForm(defaultArticleForm); setSaved(true); } });
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(defaultArticleForm);
  const update = (field: keyof typeof defaultArticleForm, value: string) => setForm(current => ({ ...current, [field]: value }));
  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(false);
    createArticle.mutate({ ...form, sponsored: 0, status: "draft", categoryId: null, authorName: "Luciano Rocha", coverImage: null, seoTitle: form.title, seoDescription: form.excerpt });
  };
  if (auth.loading) return <PortalShell><main><section className="admin-gate container"><span className="eyebrow accent-label">Área restrita</span><h1>Verificando acesso…</h1><p>O portal está validando sua sessão.</p></section></main></PortalShell>;
  if (!auth.user) return <PortalShell><main><section className="admin-gate container"><div className="admin-gate-icon"><LockKeyhole size={24} /></div><span className="eyebrow accent-label">Área restrita</span><h1>Administração do portal</h1><p>Redirecionando para a autenticação segura do proprietário.</p></section></main></PortalShell>;
  if (!isAdmin) return <PortalShell><main><section className="admin-gate container"><div className="admin-gate-icon"><LockKeyhole size={24} /></div><span className="eyebrow accent-label">Acesso não autorizado</span><h1>Esta área é do proprietário.</h1><p>Sua conta está autenticada, mas ainda não possui o papel de administrador.</p></section></main></PortalShell>;
  return <PortalShell><main><section className="admin-workspace container"><div className="admin-workspace-header"><div><span className="eyebrow accent-label">Área restrita · conteúdo</span><h1>Publicar sem tocar no código.</h1><p>Crie um rascunho, revise o SEO e publique quando o conteúdo estiver pronto.</p></div><span className="status-badge">{auth.user.name ?? "Administrador"}</span></div><div className="admin-editor-grid"><form className="admin-form" onSubmit={handleCreate}><div className="admin-form-heading"><span className="eyebrow">Novo artigo</span><h2>Comece pelo essencial</h2></div><label>Título<input required value={form.title} onChange={event => update("title", event.target.value)} placeholder="Título do artigo" /></label><label>URL amigável<input required value={form.slug} onChange={event => update("slug", event.target.value)} placeholder="url-do-artigo" /></label><label>Resumo<textarea required rows={3} value={form.excerpt} onChange={event => update("excerpt", event.target.value)} placeholder="Resumo para listagens e SEO" /></label><label>Conteúdo<textarea required rows={9} value={form.content} onChange={event => update("content", event.target.value)} placeholder="Escreva o conteúdo do artigo" /></label><div className="admin-form-actions"><button className="button button-primary" type="submit" disabled={createArticle.isPending}>{createArticle.isPending ? "Salvando…" : "Salvar rascunho"} <ArrowUpRight size={16} /></button>{saved && <span className="form-success"><Check size={15} /> Rascunho salvo</span>}</div></form><aside className="admin-sidebar"><div className="admin-sidebar-block"><span className="eyebrow">Conteúdo existente</span><h3>{adminArticles.data?.length ?? 0} artigos no banco</h3><p>Rascunhos e publicações ficam disponíveis para revisão neste espaço.</p></div><div className="admin-sidebar-block"><span className="eyebrow">Regras editoriais</span><ul><li>Defina título e resumo claros.</li><li>Revise a URL antes de publicar.</li><li>Identifique conteúdos patrocinados.</li></ul></div></aside></div></section></main></PortalShell>;
}

const defaultArticleForm = { slug: "", title: "", excerpt: "", content: "" };

export function NotFoundPage() {
  usePageMeta("Página não encontrada — LucianoRocha.dev.br", "A página solicitada não foi encontrada.");
  return <PortalShell><main><section className="not-found container"><span className="large-index">404</span><h1>Esta página tomou outro caminho.</h1><p>O endereço não existe ou ainda está sendo preparado.</p><Link href="/" className="button button-primary">Voltar ao início <ArrowUpRight size={17} /></Link></section></main></PortalShell>;
}
