import { ArrowDown, ArrowRight, ArrowUpRight, ChevronRight, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { mediaManifest } from "./content/media";
import { company, divisions } from "./content/site";

export const seq = (index: number) => String(index + 1).padStart(2, "0");

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`logo${footer ? " logo-footer" : ""}`} to="/" aria-label="Baduz home">
      {company.logo ? (
        <img src={company.logo} alt={company.name} width="130" height="34" />
      ) : (
        <>
          <span className="logo-type" aria-hidden="true">
            BADUZ<span>.</span>
          </span>
          <span className="logo-note">Ltd</span>
        </>
      )}
    </Link>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`eyebrow${dark ? " eyebrow-inverse" : ""}`}>
      <span />
      {children}
    </div>
  );
}

export function ButtonLink({
  children,
  to,
  kind = "primary",
  arrow = true,
}: {
  children: ReactNode;
  to: string;
  kind?: "primary" | "outline" | "white" | "glass";
  arrow?: boolean;
}) {
  const content = (
    <>
      {children}
      {arrow && (to.startsWith("#") ? <ArrowDown size={17} /> : <ArrowUpRight size={17} />)}
    </>
  );
  return to.startsWith("#") ? (
    <a className={`button button-${kind}`} href={to}>
      {content}
    </a>
  ) : (
    <Link className={`button button-${kind}`} to={to}>
      {content}
    </Link>
  );
}

export function TextLink({ children, to }: { children: ReactNode; to: string }) {
  return (
    <Link to={to} className="text-link">
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: { label: string; to?: string }[] }) {
  return (
    <nav className="breadcrumbs wrap" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {crumbs.map((crumb) => (
        <span key={crumb.label}>
          <ChevronRight size={13} aria-hidden="true" />
          {crumb.to ? (
            <Link to={crumb.to}>{crumb.label}</Link>
          ) : (
            <span aria-current="page">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

function constrainedMedia() {
  if (typeof window === "undefined") return true;
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    connection?.saveData === true ||
    ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "")
  );
}

const activeVideos = new Map<HTMLVideoElement, symbol>();
const waitingVideos = new Set<HTMLVideoElement>();

function playWaitingVideos() {
  for (const video of waitingVideos) {
    if (activeVideos.size >= 2) return;
    waitingVideos.delete(video);
    const attempt = Symbol();
    activeVideos.set(video, attempt);
    void video.play().catch(() => {
      if (activeVideos.get(video) !== attempt) return;
      activeVideos.delete(video);
      playWaitingVideos();
    });
  }
}

function scheduleVideo(video: HTMLVideoElement, manual: boolean) {
  if (manual && activeVideos.size >= 2) {
    const first = activeVideos.keys().next().value;
    if (first) {
      first.pause();
      activeVideos.delete(first);
      waitingVideos.add(first);
    }
    const waiting = [...waitingVideos];
    waitingVideos.clear();
    waitingVideos.add(video);
    waiting.forEach((item) => waitingVideos.add(item));
  } else {
    waitingVideos.add(video);
  }
  playWaitingVideos();
  return () => {
    waitingVideos.delete(video);
    activeVideos.delete(video);
    video.pause();
    playWaitingVideos();
  };
}

export function MediaPlayer({
  id,
  priority = false,
  controls = false,
  className = "",
  motion = false,
  posterOnly = false,
}: {
  id: string;
  priority?: boolean;
  controls?: boolean;
  className?: string;
  motion?: boolean;
  posterOnly?: boolean;
}) {
  const asset = mediaManifest[id];
  const container = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);
  const [limited, setLimited] = useState(constrainedMedia);
  const [override, setOverride] = useState<{ play: boolean } | null>(null);
  const [playing, setPlaying] = useState(false);
  const moving = (override?.play ?? !limited) && visible && tabVisible && !posterOnly;
  const hasVideo = !posterOnly && asset.type === "video" && Boolean(asset.src);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.25),
      { threshold: 0.25 },
    );
    observer.observe(element);
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setLimited(constrainedMedia());
      setOverride(null);
    };
    const updateTab = () => setTabVisible(!document.hidden);
    query.addEventListener("change", update);
    document.addEventListener("visibilitychange", updateTab);
    const connection = (navigator as Navigator & { connection?: EventTarget }).connection;
    connection?.addEventListener("change", update);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", updateTab);
      connection?.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player || !moving) return;
    return scheduleVideo(player, override?.play === true);
  }, [moving, override, asset.src, hasVideo]);

  const label = asset.origin === "baduz" ? null : asset.origin === "licensed" ? "Licensed" : "Illustrative";
  const showPause = hasVideo ? playing : moving;
  return (
    <figure
      ref={container}
      className={`media ${className}${motion && !hasVideo && !posterOnly ? " media-motion" : ""}${moving ? " is-moving" : ""}`}
    >
      <picture>
        {asset.mobilePoster && <source media="(max-width: 640px)" srcSet={asset.mobilePoster} />}
        <img
          className="media-image"
          src={asset.poster}
          alt=""
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          style={asset.position ? { objectPosition: asset.position } : undefined}
        />
      </picture>
      {hasVideo && (
        <video
          className={`media-image${playing ? " video-live" : ""}`}
          ref={video}
          muted
          loop
          playsInline
          preload={priority && moving ? "metadata" : "none"}
          aria-label="Decorative industrial footage"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onWaiting={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        >
          {asset.mobileSrc && <source media="(max-width: 640px)" src={asset.mobileSrc} />}
          <source src={asset.src} />
        </video>
      )}
      {label && <figcaption className="media-label">{label}</figcaption>}
      {controls && !posterOnly && (motion || hasVideo) && (
        <button
          type="button"
          className="media-toggle"
          onClick={() => setOverride({ play: !showPause })}
          aria-label={
            hasVideo
              ? showPause
                ? "Pause video"
                : "Play video"
              : showPause
                ? "Pause motion"
                : "Play motion"
          }
        >
          {showPause ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </figure>
  );
}

export function Dialog({
  open,
  close,
  title,
  children,
  className = "",
}: {
  open: boolean;
  close: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);
  return (
    <dialog
      ref={dialog}
      className={`dialog ${className}`}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="dialog-content">
        <div className="dialog-head">
          <h2>{title}</h2>
          <button className="icon-button" type="button" onClick={close} aria-label="Close">
            <X size={21} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function OverviewFilm({ open, close }: { open: boolean; close: () => void }) {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(() => !constrainedMedia());
  useEffect(() => {
    if (!open || !playing) return;
    const interval = window.setInterval(
      () => setFrame((value) => (value + 1) % divisions.length),
      4500,
    );
    return () => window.clearInterval(interval);
  }, [open, playing, frame]);
  const division = divisions[frame];
  return (
    <Dialog open={open} close={close} title="The Baduz overview" className="film-dialog">
      {open && (
        <>
          <MediaPlayer key={division.id} id={division.media} motion={playing} />
          <div className="film-controls">
            <button
              className="icon-button"
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause overview" : "Play overview"}
            >
              {playing ? <Pause size={19} /> : <Play size={19} />}
            </button>
            <div className="film-index">
              {divisions.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.title}
                  aria-pressed={frame === index}
                  onClick={() => setFrame(index)}
                >
                  {seq(index)}
                </button>
              ))}
            </div>
            <strong>{division.title}</strong>
            <TextLink to={division.route}>Explore division</TextLink>
          </div>
          <p className="film-note">
            Approved illustrative overview using schematic visual assets.
          </p>
        </>
      )}
    </Dialog>
  );
}
