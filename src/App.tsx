"use client";

import { ArrowUpRight, ChevronDown, ClipboardList, Globe2, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  createBrowserRouter,
  Link,
  NavLink,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router";
import { catalogue, company, divisions } from "./content/site";
import { ButtonLink, Logo, MediaPlayer, seq } from "./ui";
import { QuotePage, QuoteProvider, useQuote } from "./quote";
import {
  About,
  Catalogue,
  CategoryPage,
  Contact,
  Home,
  NotFound,
  Privacy,
  Service,
  SubtypePage,
} from "./pages";

function Header() {
  const location = useLocation();
  const [mobile, setMobile] = useState(false);
  const [solutions, setSolutions] = useState(false);
  const header = useRef<HTMLElement>(null);
  const solutionsButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const quote = useQuote();
  const closeNavigation = () => {
    setSolutions(false);
    setMobile(false);
  };
  useEffect(() => {
    closeNavigation();
  }, [location.pathname]);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        closeNavigation();
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (solutions) {
        setSolutions(false);
        solutionsButton.current?.focus();
      } else if (mobile) {
        setMobile(false);
        mobileButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [solutions, mobile]);
  const solutionRoute = divisions.some((entry) => location.pathname.startsWith(entry.route));
  return (
    <header className="site-header" ref={header}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="utility">
        <div className="wrap utility-inner">
          <span>
            <Globe2 size={13} /> Baduz Ltd <i /> Kenya
          </span>
          <span className="utility-right">
            Industrial solutions, by Baduz <small>Ltd</small>
          </span>
        </div>
      </div>
      <div className="navigation">
        <div className="wrap nav-inner">
          <Logo />
          <nav
            className={`primary-nav${mobile ? " mobile-open" : ""}`}
            aria-label="Primary"
            id="primary-menu"
          >
            <NavLink to="/" end onClick={closeNavigation}>
              Home
            </NavLink>
            <NavLink to="/about" onClick={closeNavigation}>About</NavLink>
            <button
              className={solutionRoute ? "nav-section-active" : ""}
              type="button"
              ref={solutionsButton}
              onClick={() => setSolutions(!solutions)}
              aria-expanded={solutions}
              aria-controls={solutions ? "solution-menu" : undefined}
            >
              Solutions <ChevronDown size={15} />
            </button>
            {solutions && (
              <div className="mega-panel" id="solution-menu">
                <div className="wrap mega-inner">
                  {divisions.map((division, index) => (
                    <Link
                      key={division.id}
                      to={division.route}
                      onClick={closeNavigation}
                    >
                      <MediaPlayer id={division.media} className="mega-image" />
                      <span className="mega-title">
                        <small>{seq(index)}</small>
                        {division.title}
                        <ArrowUpRight size={17} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <NavLink to="/contact" onClick={closeNavigation}>Contact</NavLink>
            <Link className="mobile-quote button button-primary" to="/request-a-quote" onClick={closeNavigation}>
              Request a Quote <ArrowUpRight size={17} />
            </Link>
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button nav-list"
              type="button"
              onClick={() => {
                closeNavigation();
                quote.open();
              }}
              aria-label={`Quote list, ${quote.items.length} items`}
            >
              <ClipboardList size={21} />
              {quote.items.length > 0 && <span>{quote.items.length}</span>}
            </button>
            <ButtonLink to="/request-a-quote">Request a Quote</ButtonLink>
            <button
              className="icon-button mobile-toggle"
              ref={mobileButton}
              type="button"
              onClick={() => {
                setMobile(!mobile);
                setSolutions(false);
              }}
              aria-controls="primary-menu"
              aria-expanded={mobile}
              aria-label={mobile ? "Close menu" : "Open menu"}
            >
              {mobile ? <X size={23} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Logo footer />
          <p>Industrial supplies, engineering, construction and fabrication.</p>
          <span>
            <Globe2 size={15} /> Kenya
          </span>
        </div>
        <div className="footer-links">
          <h2>Solutions</h2>
          {divisions.map((division) => (
            <Link key={division.id} to={division.route}>
              {division.title}
            </Link>
          ))}
        </div>
        <div className="footer-links">
          <h2>Company</h2>
          <Link to="/about">About Baduz</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
        <div className="footer-links">
          <h2>Enquiries</h2>
          <p>Tell us what you need. Start with the right division or a list of products.</p>
          <Link to="/request-a-quote" className="footer-cta">
            Request a Quote <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <span>{company.headline.join(" ")}</span>
      </div>
    </footer>
  );
}

function Layout() {
  const location = useLocation();
  const previous = useRef(location.pathname);
  useEffect(() => {
    const pathname = location.pathname.replace(/\/+$/, "") || "/";
    const routes: Record<string, string> = {
      "/about": "About Baduz",
      "/contact": "Contact",
      "/privacy": "Privacy Policy",
      "/request-a-quote": "Request a Quote",
      ...Object.fromEntries(divisions.map((division) => [division.route, division.title])),
    };
    const [, root, slug, subtype] = pathname.split("/");
    const category =
      root === "industrial-supplies" && slug
        ? catalogue.find((item) => item.slug === slug)
        : undefined;
    const title = subtype
      ? category?.subtypes.find((item) => item.slug === subtype)?.name
      : (category?.name ?? routes[pathname]);
    document.title =
      pathname === "/"
        ? `${company.name} | ${company.headline.join(" ")}`
        : `${title ?? "Page not found"} | ${company.name}`;
    const description =
      category?.subtypes.find((item) => item.slug === subtype)?.description ??
      category?.description ??
      divisions.find((division) => division.route === pathname)?.summary ??
      (
        {
          "/about": company.overview,
          "/contact": "Find the contact details for Baduz Ltd in Kenya.",
          "/privacy": "Read how Baduz handles enquiry information.",
          "/request-a-quote": "Prepare a contextual quote enquiry for Baduz Ltd.",
        } as Record<string, string>
      )[pathname] ??
      company.introduction;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else if (previous.current !== location.pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
    }
    previous.current = location.pathname;
  }, [location.pathname, location.hash]);
  return (
    <QuoteProvider>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </QuoteProvider>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "industrial-supplies", Component: Catalogue },
      { path: "industrial-supplies/:category", Component: CategoryPage },
      { path: "industrial-supplies/:category/:subtype", Component: SubtypePage },
      { path: "engineering", element: <Service key="engineering" id="engineering" /> },
      { path: "construction", element: <Service key="construction" id="construction" /> },
      { path: "fabrication", element: <Service key="fabrication" id="fabrication" /> },
      { path: "contact", Component: Contact },
      { path: "privacy", Component: Privacy },
      { path: "request-a-quote", Component: QuotePage },
      { path: "*", Component: NotFound },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
