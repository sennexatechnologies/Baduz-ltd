import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  ClipboardList,
  Clock3,
  Factory,
  HardHat,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Search,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import {
  catalogue,
  company,
  delivery,
  divisions,
  engineering,
  fabrication,
  featured,
  lifecycle,
  matchesSearch,
  principles,
  type Category,
  type Chapter,
  type Subtype,
} from "./content/site";
import { Breadcrumbs, ButtonLink, Eyebrow, MediaPlayer, seq, TextLink } from "./ui";
import { ContactEnquiry, quoteUrl, useQuote } from "./quote";

const divisionIcons = [Boxes, Settings, HardHat, Factory];
const cataloguePath = "/industrial-supplies";
const categoryPath = (category: Category) => `${cataloguePath}/${category.slug}`;
const subtypePath = (category: Category, subtype: Subtype) =>
  `${categoryPath(category)}/${subtype.slug}`;

function DivisionCard({ index }: { index: number }) {
  const division = divisions[index];
  const Icon = divisionIcons[index];
  return (
    <Link to={division.route} className="division-card">
      <MediaPlayer id={division.media} className="division-image" />
      <div className="division-details">
        <div className="division-meta">
          <Icon size={21} strokeWidth={1.65} />
          <span>{seq(index)} / 04</span>
        </div>
        <h3>{division.title}</h3>
        <p>{division.summary}</p>
        <span className="card-link">
          Explore division <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}

function ProductCard({ category, matched = [] }: { category: Category; matched?: Subtype[] }) {
  return (
    <article className="product-card">
      <Link to={categoryPath(category)} className="product-main">
        <MediaPlayer id={category.film} className="product-image" />
        <div className="product-details">
          <span className="product-meta">
            {category.family} <i /> {category.subtypes.length} sub-types
          </span>
          <div>
            <h3>{category.name}</h3>
            <ArrowUpRight size={18} />
          </div>
        </div>
      </Link>
      {matched.length > 0 && (
        <div className="matched">
          <span>Matching sub-types</span>
          {matched.slice(0, 4).map((item) => (
            <Link key={item.id} to={subtypePath(category, item)}>
              {item.name}
              <ArrowUpRight size={13} />
            </Link>
          ))}
          {matched.length > 4 && (
            <Link to={`${categoryPath(category)}#sub-types`}>
              See all sub-types <ArrowRight size={13} />
            </Link>
          )}
        </div>
      )}
    </article>
  );
}

function SectionLead({
  label,
  title,
  description,
  action,
}: {
  label: string;
  title: string;
  description?: string;
  action?: { label: string; to: string };
}) {
  return (
    <div className="section-lead">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action && (
        <ButtonLink to={action.to} kind="outline">
          {action.label}
        </ButtonLink>
      )}
    </div>
  );
}

export function Conversion({
  title = "Have a requirement?",
  subtitle = "Let’s find the right solution.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="conversion">
      <div className="wrap conversion-inner">
        <div>
          <Eyebrow dark>Start the conversation</Eyebrow>
          <h2>
            {title}
            <br />
            <span>{subtitle}</span>
          </h2>
        </div>
        <ButtonLink to="/request-a-quote" kind="white">
          Request a Quote
        </ButtonLink>
      </div>
    </section>
  );
}

function ChapterView({
  chapters,
  variant = "default",
}: {
  chapters: readonly Chapter[];
  variant?: "default" | "reverse";
}) {
  const [selected, setSelected] = useState(0);
  const active = chapters[selected] ?? chapters[0];
  return (
    <div className={`chapter-view chapter-${variant}`}>
      <div className="chapter-list" role="group" aria-label="Explore the sequence">
        {chapters.map((chapter, index) => (
          <button
            type="button"
            key={chapter.title}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span>{seq(index)}</span>
            <strong>{chapter.title}</strong>
            <ArrowRight size={17} />
          </button>
        ))}
      </div>
      <article className="chapter-preview" aria-live="polite">
        <MediaPlayer
          key={active.media}
          id={active.media}
          className="chapter-image"
          motion
          controls
        />
        <div>
          <span className="product-meta">Chapter {seq(selected)}</span>
          <h3>{active.title}</h3>
          <p>{active.description}</p>
        </div>
      </article>
    </div>
  );
}

function Principles() {
  return (
    <div className="principle-grid">
      {principles.map((principle, index) => (
        <article key={principle.title}>
          <span>{seq(index)} /</span>
          <h3>{principle.title}</h3>
          <p>{principle.description}</p>
        </article>
      ))}
    </div>
  );
}

const heroSlides = [
  "/media/home/hero.webp",
  "/media/products/actuators/actuators-family.webp",
  "/media/valves-and-flow-control.webp",
  "/media/services/engineering/engineering.webp",
  "/media/services/construction/construction.webp",
  "/media/services/fabrication/fabrication.webp",
];

function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(() =>
    typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !document.hidden), { threshold: 0.05 });
    observer.observe(node);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!preference.matches);
    const updateTab = () => setVisible(!document.hidden && node.getBoundingClientRect().bottom > 0 && node.getBoundingClientRect().top < window.innerHeight);
    preference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateTab);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateTab);
    };
  }, []);
  useEffect(() => {
    if (!visible || !motionAllowed) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % heroSlides.length), 6000);
    return () => window.clearInterval(timer);
  }, [visible, motionAllowed]);
  return (
    <div className="hero-slideshow" ref={root} aria-hidden="true">
      {heroSlides.map((src, index) => (
        <img key={src} src={src} alt="" className={`hero-slide${active === index ? " is-active" : ""}`} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : undefined} decoding="async" />
      ))}
    </div>
  );
}

type GalleryItem = { label: string; title: string; images: string[] };
const galleryItems: GalleryItem[] = [
  { label: "ACTUATION", title: "Rotork actuator", images: ["/media/products/valves-and-flow-control/rotork-actuator.jpeg", "/media/products/actuators/actuators-family.webp", "/media/actuators.webp"] },
  { label: "FLOW CONTROL", title: "Valves & components", images: ["/media/valves-and-flow-control.webp", "/media/products/valves-and-flow-control/valves-and-flow-control.webp", "/media/pressure-gauges.webp"] },
  { label: "INDUSTRIAL EQUIPMENT", title: "Equipment & supplies", images: ["/media/industrial-supplies.webp", "/media/industrial-tools.webp", "/media/lifting-equipment.webp"] },
  { label: "ENGINEERING", title: "Engineering solutions", images: ["/media/engineering.webp", "/media/services/engineering/mechanical/mechanical-poster.webp", "/media/services/engineering/electrical/electrical-poster.webp"] },
];

function GalleryCard({ item, large = false }: { item: GalleryItem; large?: boolean }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !document.hidden), { threshold: 0.2 });
    observer.observe(node);
    const update = () => setVisible(!document.hidden && node.getBoundingClientRect().bottom > 0 && node.getBoundingClientRect().top < window.innerHeight);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % item.images.length), 5600);
    return () => window.clearInterval(timer);
  }, [visible, item.images.length]);
  const image = item.images[active];
  return (
    <a ref={root} className={`gallery-card${large ? " gallery-card-large" : ""}`} href={image} target="_blank" rel="noreferrer">
      {item.images.map((src, index) => <img key={src} src={src} alt={index === active ? item.title : ""} className={index === active ? "is-active" : ""} loading="lazy" />)}
      <span><small>{item.label}</small><strong>{item.title}</strong></span>
    </a>
  );
}

export function Home() {
  return (
    <>
      <section className="home-hero">
        <HeroSlideshow />
        <div className="hero-scrim" />
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <Eyebrow dark>INDUSTRIAL EXPERTISE · KENYA</Eyebrow>
            <h1>
              {company.headline[0]}
              <br />
              <span>{company.headline[1]}</span>
            </h1>
            <p>{company.introduction}</p>
            <div className="actions">
              <ButtonLink to="#solutions" kind="white">
                Explore Our Solutions
              </ButtonLink>
              <ButtonLink to="/request-a-quote" kind="glass">
                Request a Quote
              </ButtonLink>
            </div>
          </div>

        </div>
      </section>
      <div className="division-band">
        <div className="wrap division-band-grid" aria-label="Our four divisions">
          {divisions.map((division, index) => {
            const Icon = divisionIcons[index];
            return (
              <Link key={division.id} to={division.route}>
                <Icon size={21} strokeWidth={1.6} />
                <span>{division.title}</span>
                <ArrowUpRight size={15} className="band-arrow" />
              </Link>
            );
          })}
        </div>
      </div>
      <section className="corporate-intro section wrap" aria-labelledby="corporate-intro-title">
        <div className="corporate-intro-media">
          <MediaPlayer id="industrial-supplies" className="corporate-intro-image" priority />
          <div className="corporate-image-caption"><span>BADUZ LTD.</span><span>Industrial solutions · Kenya</span></div>
        </div>
        <div className="corporate-intro-copy">
          <Eyebrow>Built around industry</Eyebrow>
          <h2 id="corporate-intro-title">One partner. Four connected disciplines.</h2>
          <p>{company.overview}</p>
          <p className="corporate-intro-secondary">From sourcing industrial components to engineering, construction and fabrication, explore the part of BADUZ that fits your requirement.</p>
          <ButtonLink to="/about" kind="outline">Discover BADUZ</ButtonLink>
          <div className="corporate-proof" aria-label="BADUZ catalogue overview">
            <div><strong>{catalogue.length}</strong><span>Product categories</span></div>
            <div><strong>{catalogue.reduce((total, item) => total + item.subtypes.length, 0)}</strong><span>Product sub-types</span></div>
            <div><strong>04</strong><span>Business divisions</span></div>
          </div>
        </div>
      </section>
      <section className="section wrap" id="solutions">
        <SectionLead
          label="01 / Our divisions"
          title="Four divisions. One focus."
          description="Find the right starting point for what you need to source, design, build or adapt."
        />
        <div className="divisions-grid">
          {divisions.map((division, index) => (
            <DivisionCard key={division.id} index={index} />
          ))}
        </div>
      </section>
      <section className="section tint" id="products">
        <div className="wrap">
          <SectionLead
            label="02 / The catalogue"
            title="Featured product categories"
            description="Start with a product family, then explore the sub-types relevant to your application."
            action={{ label: "View All Products", to: cataloguePath }}
          />
          <div className="products-grid">
            {featured.map((category) => (
              <ProductCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
      <section className="catalogue-index-section section" aria-labelledby="catalogue-index-title">
        <div className="wrap">
          <div className="catalogue-index-heading">
            <div>
              <Eyebrow>Explore the range</Eyebrow>
              <h2 id="catalogue-index-title">Find your product category.</h2>
              <p>Browse the catalogue by product family, then move into the relevant sub-types and quotation journey.</p>
            </div>
            <ButtonLink to={cataloguePath} kind="white">Explore full catalogue</ButtonLink>
          </div>
          <div className="catalogue-index-grid">
            {catalogue.map((category, index) => (
              <Link key={category.id} to={categoryPath(category)} className="catalogue-index-link">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{category.name}</strong>
                <small>{category.subtypes.length} sub-types</small>
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap gallery-section" id="gallery">
        <SectionLead label="03 / Product gallery" title="Equipment, components and applications" description="A closer look at selected industrial product families and equipment Baduz works with." />
        <div className="gallery-grid">
          {galleryItems.map((item, index) => <GalleryCard key={item.label} item={item} large={index === 0} />)}
        </div>
      </section>
      <section className="section tint rotork-section">
        <div className="wrap rotork-inner"><div><Eyebrow>Product specialisation</Eyebrow><h2>Rotork actuators</h2><p>Baduz identifies as an authorised reseller for Rotork actuators. Contact the team for product information and application enquiries.</p></div><ButtonLink to="/contact">Enquire about Rotork</ButtonLink></div>
      </section>
      <section className="section wrap clients-section">
        <SectionLead label="04 / Selected clients" title="Organisations we have served" description="Selected client relationships shared by Baduz." />
        <div className="client-list" aria-label="Selected client organisations">
          <a className="client-logo" href="https://totalenergies.com/" target="_blank" rel="noreferrer" aria-label="TotalEnergies website">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/TotalEnergies_wordmark_%282021-present%29.svg/960px-TotalEnergies_wordmark_%282021-present%29.svg.png" alt="TotalEnergies" loading="lazy" />
          </a>
          <a className="client-logo" href="https://www.vtti.com/" target="_blank" rel="noreferrer" aria-label="VTTI website">
            <img src="https://www.vtti.com/wp-content/themes/vtti_2024/images/vtti_footer_logo.svg" alt="VTTI" loading="lazy" />
          </a>
          <a className="client-logo" href="https://rubiskenya.com/" target="_blank" rel="noreferrer" aria-label="RUBiS Energy Kenya website">
            <img src="https://rubiskenya.com/wp-content/uploads/2020/10/new-logo2.jpg" alt="RUBiS Energy Kenya" loading="lazy" />
          </a>
          <a className="client-logo" href="https://www.kpc.co.ke/" target="_blank" rel="noreferrer" aria-label="Kenya Pipeline Company website">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Logo_of_KPC.jpg" alt="Kenya Pipeline Company" loading="lazy" />
          </a>
          <a className="client-logo" href="https://www.kengen.co.ke/" target="_blank" rel="noreferrer" aria-label="KenGen website">
            <img src="https://pbs.twimg.com/profile_images/1136929723731324928/pAoKAUYL.png" alt="KenGen — Energy for the nation" loading="lazy" />
          </a>
        </div>
        <p className="gallery-note">Logos are displayed in their original brand colours. Each mark links to its organisation's website; external brand assets remain the property of their respective owners.</p>
      </section>
      <section className="section wrap">
        <SectionLead
          label="05 / Engineering"
          title="Engineering disciplines"
          description="Find the discipline that fits your technical brief."
          action={{ label: "Explore Engineering", to: "/engineering" }}
        />
        <ChapterView chapters={engineering} />
      </section>
      <section className="section tint">
        <div className="wrap">
          <SectionLead
            label="04 / Construction"
            title="From definition to handover"
            description="Explore the five stages of the construction lifecycle."
            action={{ label: "Explore Construction", to: "/construction" }}
          />
          <ChapterView chapters={lifecycle} variant="reverse" />
        </div>
      </section>
      <section className="section wrap">
        <div className="feature-split">
          <MediaPlayer id="container-conversion" className="feature-image" motion controls />
          <div className="feature-copy">
            <Eyebrow>05 / Fabrication</Eyebrow>
            <h2>Make the space work for you.</h2>
            <p>
              Explore office setups, accommodation units, commercial spaces and practical container
              conversions.
            </p>
            <ButtonLink to="/fabrication" kind="outline">
              Explore Fabrication
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <SectionLead label="06 / Our approach" title="Why Baduz" />
          <Principles />
        </div>
      </section>
      <Conversion />
    </>
  );
}

function PageBanner({
  label,
  title,
  copy,
  media,
  children,
  product = false,
}: {
  label: string;
  title: string;
  copy: string;
  media?: string;
  children?: React.ReactNode;
  product?: boolean;
}) {
  return (
    <section
      className={`page-banner${media ? " page-banner-media" : ""}${product ? " page-banner-product" : ""}`}
    >
      {media && (
        <MediaPlayer key={media} id={media} className="page-banner-image" priority controls />
      )}
      <div className="wrap page-banner-content">
        <Eyebrow dark={Boolean(media)}>{label}</Eyebrow>
        <h1>{title}</h1>
        <p>{copy}</p>
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}

function SearchBox({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="search-box">
      <Search size={21} aria-hidden="true" />
      <input
        type="search"
        aria-label={label}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button
          type="button"
          className="icon-button"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}

export function Catalogue() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const activeFamily = params.get("family") ?? "";
  const families = Array.from(new Set(catalogue.map((item) => item.family))).sort();
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const results = catalogue.flatMap((category) => {
    if (activeFamily && category.family !== activeFamily) return [];
    const matchesCategory = matchesSearch(
      query,
      category.name,
      category.family,
      category.description,
    );
    const matched =
      query.trim() && !matchesCategory
        ? category.subtypes.filter((item) =>
            matchesSearch(
              query,
              item.name,
              item.family ?? "",
              item.description ?? "",
              category.name,
              category.family,
            ),
          )
        : [];
    return matchesCategory || matched.length ? [{ category, matched }] : [];
  });
  return (
    <>
      <Breadcrumbs crumbs={[{ label: "Industrial Supplies" }]} />
      <PageBanner
        label="01 / Our divisions"
        title="Industrial Supplies"
        copy={divisions[0].summary}
        media="industrial-supplies"
      >
        <ButtonLink to="#catalogue" kind="white">
          Browse the catalogue
        </ButtonLink>
        <ButtonLink to={quoteUrl({ division: "industrial-supplies" })} kind="glass">
          Request a Quote
        </ButtonLink>
      </PageBanner>
      <section className="supplies-finder" id="catalogue">
        <div className="section wrap">
          <SectionLead
            label="Product finder"
            title="Explore the catalogue"
            description="Search by category, sub-type or keyword. Add products to your quote list as you go."
          />
          <div className="catalogue-tools">
            <SearchBox
              label="Search the catalogue"
              value={query}
              onChange={(value) => update("q", value)}
              placeholder="Search products, e.g. ball valves"
            />
            <label className="catalogue-select">
              <span>Product family</span>
              <select
                value={activeFamily}
                onChange={(event) => update("family", event.target.value)}
              >
                <option value="">All families</option>
                {families.map((family) => (
                  <option key={family}>{family}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="result-count" aria-live="polite">
            {results.length} {results.length === 1 ? "category" : "categories"}
            {query.trim() ? ` matching “${query.trim()}”` : ""}
          </p>
          {results.length ? (
            <div className="products-grid">
              {results.map(({ category, matched }) => (
                <ProductCard key={category.id} category={category} matched={matched} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <Search size={30} />
              <h3>No matching products</h3>
              <p>Try a different keyword or reset the filters.</p>
              <button className="button button-outline" type="button" onClick={() => setParams({})}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
      <Conversion />
    </>
  );
}

function SubtypeCard({
  category,
  item,
  index,
}: {
  category: Category;
  item: Subtype;
  index: number;
}) {
  const { items, toggle } = useQuote();
  const added = items.includes(item.id);
  return (
    <article className="subtype-card">
      <MediaPlayer id={item.id} className="subtype-image" motion controls />
      <div className="subtype-copy">
        <span className="product-meta">Sub-type {seq(index)}</span>
        <h3>
          <Link to={subtypePath(category, item)}>{item.name}</Link>
        </h3>
        <p>
          {item.description ??
            `Tell us how you intend to use ${item.name.toLocaleLowerCase("en-KE")} and what your equipment requires.`}
        </p>
        <div className="subtype-actions">
          <TextLink to={quoteUrl({ category: category.id, subtype: item.id })}>Enquire</TextLink>
          <button
            className="button button-outline button-compact"
            type="button"
            aria-pressed={added}
            onClick={() => toggle(item.id)}
          >
            {added ? (
              <>
                <Check size={15} /> Added
              </>
            ) : (
              "Add to quote list"
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function CategoryFilm({ category }: { category: Category }) {
  return (
    <PageBanner
      label={`Industrial Supplies / ${category.family}`}
      title={category.name}
      copy={category.description}
      media={category.film}
      product
    >
      <ButtonLink to={quoteUrl({ category: category.id })} kind="white">
        Request a Quote
      </ButtonLink>
      <ButtonLink to="#sub-types" kind="glass">
        Browse sub-types
      </ButtonLink>
    </PageBanner>
  );
}

function SubtypeReel({ category }: { category: Category }) {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const filtered = category.subtypes.filter((item) =>
    matchesSearch(query, item.name, item.family ?? "", item.description ?? ""),
  );
  const groups = Array.from(new Set(filtered.map((item) => item.family ?? "Product sub-types")));
  return (
    <section className="section wrap" id="sub-types">
      <SectionLead
        label="The sub-type reel"
        title={`Explore ${category.name.toLocaleLowerCase("en-KE")}`}
        description="Move through the reel or search for a specific sub-type."
      />
      <SearchBox
        label="Search sub-types"
        value={query}
        placeholder="Search within this category"
        onChange={(value) => setParams(value ? { q: value } : {}, { replace: true })}
      />
      <p className="result-count" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "sub-type" : "sub-types"}
      </p>
      {groups.map((group) => (
        <ReelRow
          key={group}
          title={group}
          items={filtered.filter((item) => (item.family ?? "Product sub-types") === group)}
          category={category}
        />
      ))}
      {!filtered.length && (
        <div className="empty">
          <Search size={28} />
          <h3>No sub-types match this search</h3>
          <button className="button button-outline" type="button" onClick={() => setParams({})}>
            Reset search
          </button>
        </div>
      )}
    </section>
  );
}

function ReelRow({
  title,
  items,
  category,
}: {
  title: string;
  items: Subtype[];
  category: Category;
}) {
  const id = `reel-${category.slug}-${title.replace(/\W+/g, "-").toLowerCase()}`;
  const step = (direction: number) => {
    const element = document.getElementById(id);
    if (!element) return;
    const width = (element.firstElementChild?.clientWidth ?? 300) + 18;
    element.scrollBy({
      left: width * direction,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };
  return (
    <div className="reel-group">
      <div className="reel-heading">
        <h3>{title}</h3>
        <div className="reel-controls">
          <button
            type="button"
            className="icon-button"
            aria-label={`Previous ${title.toLowerCase()}`}
            aria-controls={id}
            onClick={() => step(-1)}
          >
            <ArrowLeft size={19} />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label={`Next ${title.toLowerCase()}`}
            aria-controls={id}
            onClick={() => step(1)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
      <div className="reel" id={id} aria-label={title} tabIndex={0}>
        {items.map((item) => (
          <SubtypeCard
            key={item.id}
            category={category}
            item={item}
            index={category.subtypes.indexOf(item)}
          />
        ))}
      </div>
    </div>
  );
}

export function EnquiryPanel({ category, subtype }: { category: Category; subtype?: Subtype }) {
  return (
    <aside className="enquiry-panel">
      <div className="wrap enquiry-panel-inner">
        <ClipboardList size={22} />
        <div>
          <span>{subtype ? `${category.name} / ${subtype.name}` : "Enquire about"}</span>
          <strong>{subtype?.name ?? category.name}</strong>
        </div>
        <ButtonLink to={quoteUrl({ category: category.id, subtype: subtype?.id })}>
          Enquire
        </ButtonLink>
      </div>
    </aside>
  );
}

export function CategoryPage() {
  const { category: slug } = useParams();
  const category = catalogue.find((item) => item.slug === slug);
  if (!category) return <NotFound />;
  return (
    <>
      <Breadcrumbs
        crumbs={[{ label: "Industrial Supplies", to: cataloguePath }, { label: category.name }]}
      />
      <CategoryFilm category={category} />
      <SubtypeReel category={category} />
      <EnquiryPanel category={category} />
    </>
  );
}

export function SubtypePage() {
  const { category: slug, subtype: subtypeSlug } = useParams();
  const category = catalogue.find((item) => item.slug === slug);
  const item = category?.subtypes.find((entry) => entry.slug === subtypeSlug);
  const { items, toggle } = useQuote();
  if (!category || !item) return <NotFound />;
  const added = items.includes(item.id);
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { label: "Industrial Supplies", to: cataloguePath },
          { label: category.name, to: categoryPath(category) },
          { label: item.name },
        ]}
      />
      <PageBanner
        label={`${category.name} / Sub-type`}
        title={item.name}
        copy={
          item.description ??
          `Tell us what your application requires when you enquire about ${item.name.toLowerCase()}.`
        }
        media={item.id}
        product
      >
        <ButtonLink to={quoteUrl({ category: category.id, subtype: item.id })} kind="white">
          Enquire
        </ButtonLink>
        <button
          type="button"
          className="button button-glass"
          aria-pressed={added}
          onClick={() => toggle(item.id)}
        >
          {added ? (
            <>
              <Check size={17} /> Added to quote list
            </>
          ) : (
            <>
              <Package size={17} /> Add to quote list
            </>
          )}
        </button>
      </PageBanner>
      <section className="section wrap">
        <SectionLead label="Continue exploring" title={`More from ${category.name}`} />
        <ReelRow
          title="Related sub-types"
          items={category.subtypes.filter((entry) => entry.id !== item.id)}
          category={category}
        />
      </section>
      <EnquiryPanel category={category} subtype={item} />
    </>
  );
}

function ContainerComparison() {
  const [converted, setConverted] = useState(true);
  return (
    <div className="comparison">
      <MediaPlayer
        key={String(converted)}
        id={converted ? "container-conversion" : "container-shell"}
        className="feature-image"
        motion
        controls
      />
      <div className="comparison-tabs" role="group" aria-label="Compare the container concepts">
        <button type="button" aria-pressed={!converted} onClick={() => setConverted(false)}>
          01 / Container shell
        </button>
        <button type="button" aria-pressed={converted} onClick={() => setConverted(true)}>
          02 / Site office concept
        </button>
      </div>
    </div>
  );
}

export function Service({ id }: { id: "engineering" | "construction" | "fabrication" }) {
  const division = divisions.find((entry) => entry.id === id)!;
  const chapters =
    id === "engineering" ? engineering : id === "construction" ? lifecycle : fabrication;
  const title =
    id === "engineering"
      ? "Engineering disciplines"
      : id === "construction"
        ? "The project lifecycle"
        : "Explore fabrication";
  return (
    <>
      <Breadcrumbs crumbs={[{ label: division.title }]} />
      <PageBanner
        label={`${seq(divisions.indexOf(division))} / Our divisions`}
        title={division.title}
        media={division.media}
        copy={division.summary}
      >
        <ButtonLink to="#service-details" kind="white">
          Explore {id}
        </ButtonLink>
        <ButtonLink to={quoteUrl({ division: id })} kind="glass">
          Request a Quote
        </ButtonLink>
      </PageBanner>
      <section className="section wrap" id="service-details">
        <SectionLead label={division.title} title={title} />
        <ChapterView chapters={chapters} />
      </section>
      {id === "construction" && (
        <section className="section tint">
          <div className="wrap">
            <SectionLead label="Construction / Delivery" title="Delivery methods" />
            <ChapterView chapters={delivery} variant="reverse" />
          </div>
        </section>
      )}
      {id === "fabrication" && (
        <section className="section tint">
          <div className="wrap feature-split">
            <ContainerComparison />
            <div className="feature-copy">
              <Eyebrow>Fabrication / Container conversion</Eyebrow>
              <h2>From a container to a usable space.</h2>
              <p>
                Begin with the intended use, location and approximate dimensions. Then consider
                access, daylight, internal layout, utilities and fit-out.
              </p>
              <ButtonLink
                to={quoteUrl({ division: "fabrication", option: "Container Conversion" })}
                kind="outline"
              >
                Discuss a conversion
              </ButtonLink>
            </div>
          </div>
        </section>
      )}
      <Conversion />
    </>
  );
}

export function About() {
  return (
    <>
      <Breadcrumbs crumbs={[{ label: "About" }]} />
      <PageBanner
        label="About Baduz"
        title="Industrial work, approached practically."
        copy={company.overview}
        media="engineering"
      >
        <ButtonLink to="/contact" kind="white">
          Contact Baduz
        </ButtonLink>
      </PageBanner>
      <section className="section wrap founding-section">
        <div className="founding-number">2016</div>
        <div><Eyebrow>Established in Kenya</Eyebrow><h2>Built on industrial experience.</h2><p>Baduz Ltd was founded in 2016, bringing together industrial supplies, engineering, construction and fabrication.</p></div>
      </section>
      <section className="section wrap">
        <SectionLead label="About / Our direction" title="How we approach the work" />
        <div className="about-grid">
          <article>
            <span className="product-meta">01 / Our mission</span>
            <h3>Mission</h3>
            <p>
              {company.mission ||
                "The company mission will be added after Baduz confirms the wording."}
            </p>
          </article>
          <article>
            <span className="product-meta">02 / Our vision</span>
            <h3>Vision</h3>
            <p>
              {company.vision ||
                "The company vision will be added after Baduz confirms the wording."}
            </p>
          </article>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <SectionLead label="Why Baduz" title="Principles behind the work" />
          <Principles />
        </div>
      </section>
      <Conversion />
    </>
  );
}

export function Contact() {
  const { emails, whatsappNumber, phoneNumbers, status } = company.contact;
  const whatsapp =
    status === "approved" && /^\+[1-9]\d{7,14}$/.test(whatsappNumber)
      ? `https://wa.me/${whatsappNumber.slice(1)}`
      : null;

  return (
    <>
      <Breadcrumbs crumbs={[{ label: "Contact" }]} />
      <section className="page-banner contact-hero">
        <div className="wrap contact-layout">
          <div className="contact-main">
            <Eyebrow>Contact Baduz</Eyebrow>
            <h1>Let’s talk about your requirement.</h1>
            <p>
              The best place to start is with what you need to source, the scope you are working
              with, or the space you want to adapt.
            </p>
            <ContactEnquiry />
          </div>
          <div className="contact-support">
            <MediaPlayer id="contact" className="contact-image" priority posterOnly />
            <div className="contact-channel">
              <MessageCircle size={22} aria-hidden="true" />
              <div>
                <h2>WhatsApp</h2>
                <p id="contact-whatsapp-note">
                  {whatsapp ? "Chat directly with Baduz on WhatsApp." : "Contact Baduz through email."}
                </p>
              </div>
              {whatsapp ? (
                <a className="button button-outline" href={whatsapp}>
                  Chat on WhatsApp <ArrowUpRight size={16} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <SectionLead label="Contact details" title="Get in touch" />
        <div className="contact-grid">
          <article>
            <Phone size={24} />
            <h2>Telephone</h2>
            {phoneNumbers.map((number) => <a href={`tel:${number}`} key={number}>{number}</a>)}
          </article>
          <article>
            <MessageCircle size={24} />
            <h2>WhatsApp</h2>
            <a href={whatsapp ?? "https://wa.me/254112738100"}>0112738100</a>
          </article>
          <article>
            <Mail size={24} />
            <h2>Email</h2>
            {emails.map((address) => (
              <a href={`mailto:${address}`} key={address}>{address}</a>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  return (
    <>
      <Breadcrumbs crumbs={[{ label: "Privacy Policy" }]} />
      <PageBanner
        label="Website information"
        title="Privacy Policy"
        copy="How information submitted through the Baduz website enquiry forms is used."
      />
      <section className="section wrap reading">
        <ShieldCheck size={30} />
        <h2>Quote enquiries</h2>
        <p>
          When you submit a contact enquiry or quotation request, the information you provide—such
          as your name, company, email address, telephone number and enquiry details—is sent to
          Baduz Ltd at farzan@baduz.co.ke so the team can review and respond
          to your request. Email delivery is handled by a third-party transactional email provider.
          Do not submit passwords, payment-card details or other sensitive personal information
          through these forms.
        </p>
        <h2>Your quote list</h2>
        <p>
          The quote list stores selected product IDs in this browser using local storage. You can
          remove items individually or clear the list from the quote drawer. The list is included
          in a quotation request only when you submit that form.
        </p>
        <h2>Attachments</h2>
        <p>The website enquiry forms do not currently accept file attachments.</p>
        <TextLink to="/contact">Contact Baduz</TextLink>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <section className="empty not-found wrap">
      <Eyebrow>404 / Page not found</Eyebrow>
      <h1>We couldn’t find that page.</h1>
      <p>The page may have moved. You can start with our catalogue or return to the homepage.</p>
      <div className="actions">
        <ButtonLink to="/">Back to home</ButtonLink>
        <ButtonLink to={cataloguePath} kind="outline">
          Explore catalogue
        </ButtonLink>
      </div>
    </section>
  );
}
