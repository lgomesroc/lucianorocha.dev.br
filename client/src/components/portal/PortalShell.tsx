import { ArrowUpRight, Clock3, Menu, Search, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import type { Article, Project } from "@/data/portal";
import { siteDescription } from "@/data/portal";

const navItems = [
  { href: "/blog", label: "Artigos" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
];

export function usePageMeta(title: string, description = siteDescription) {
  useEffect(() => {
    document.title = title;
    const origin = "https://lucianorocha.dev.br";
    const canonical = `${origin}${window.location.pathname}`;
    const updateMeta = (selector: string, content: string) => {
      const tag = document.querySelector(selector);
      if (tag) tag.setAttribute("content", content);
    };
    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[property="og:url"]', canonical);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute("href", canonical);
  }, [title, description]);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="wordmark" onClick={() => setOpen(false)} aria-label="LucianoRocha.dev.br — início">
          <span className="wordmark-mark">[<i>·</i>]</span>
          <span>LucianoRocha<span className="wordmark-domain">.dev.br</span></span>
        </Link>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navegação principal">
          {navItems.map(item => (
            <Link key={item.href} href={item.href} className={location === item.href ? "active" : ""} onClick={() => setOpen(false)}>{item.label}</Link>
          ))}
          <Link href="/parcerias" className="nav-cta" onClick={() => setOpen(false)}>Parcerias <ArrowUpRight size={15} /></Link>
        </nav>
        <button className="menu-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(value => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="wordmark footer-wordmark"><span className="wordmark-mark">[<i>·</i>]</span><span>LucianoRocha<span className="wordmark-domain">.dev.br</span></span></Link>
          <p className="footer-note">Tecnologia com mais contexto.<br />Código com mais clareza.</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Explorar</span>
          <Link href="/blog">Artigos</Link>
          <Link href="/projetos">Projetos</Link>
          <Link href="/sobre">Sobre</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Conversa</span>
          <Link href="/parcerias">Parcerias</Link>
          <Link href="/contato">Contato</Link>
          <Link href="/admin">Administração</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Legal</span>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/cookies">Cookies</Link>
          <Link href="/termos-de-uso">Termos de uso</Link>
        </div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Luciano Rocha</span><span>Publicação independente</span></div>
    </footer>
  );
}

export function PortalShell({ children }: { children: ReactNode }) {
  return <div className="portal-app"><SiteHeader />{children}<SiteFooter /></div>;
}

export function PageIntro({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="page-intro container">
      <div className="page-intro-copy"><span className="eyebrow accent-label">{eyebrow}</span><h1>{title}</h1><p>{intro}</p></div>
      {children && <div className="page-intro-aside">{children}</div>}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, href, linkLabel = "Ver todos" }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return <div className="section-heading"><div><span className="eyebrow accent-label">{eyebrow}</span><h2>{title}</h2></div>{href && <Link href={href} className="text-link">{linkLabel}<ArrowUpRight size={16} /></Link>}</div>;
}

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <Link href={`/artigo/${article.slug}`} className={`article-card ${featured ? "featured-card" : ""}`}>
      <div className="article-card-top"><span className="article-number">{article.number}</span><span className="eyebrow">{article.category}</span>{article.sponsored && <span className="sponsored-tag">Patrocinado</span>}</div>
      <div className="article-card-body"><h3>{article.title}</h3><p>{article.excerpt}</p></div>
      <div className="article-card-meta"><span>{article.date}</span><span className="meta-separator">·</span><span><Clock3 size={14} /> {article.minutes} min</span><ArrowUpRight className="card-arrow" size={18} /></div>
    </Link>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projeto/${project.slug}`} className="project-card">
      <div className="project-card-top"><span className="article-number">{project.number}</span><span className="eyebrow">{project.eyebrow}</span></div>
      <div><h3>{project.name}</h3><p>{project.description}</p></div>
      <div className="project-card-bottom"><span>{project.status}</span><ArrowUpRight size={18} /></div>
    </Link>
  );
}

export function AdSlot({ label = "Espaço reservado para publicidade" }: { label?: string }) {
  return <div className="ad-slot" aria-label="Espaço publicitário reservado"><span className="eyebrow">{label}</span><span className="ad-slot-note">Sem anúncios ativos</span></div>;
}

export function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="search-field"><Search size={18} /><input value={value} onChange={event => onChange(event.target.value)} placeholder="Buscar artigos" aria-label="Buscar artigos" /></label>;
}

export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return <div className="prose">{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>;
}
