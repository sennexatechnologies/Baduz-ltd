import { ArrowRight, CheckCircle2, ClipboardList, FileText, LoaderCircle, Trash2 } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Link, useSearchParams } from "react-router";
import {
  catalogue,
  delivery,
  divisions,
  engineering,
  fabrication,
  lifecycle,
} from "./content/site";
import { Breadcrumbs, ButtonLink, Dialog, Eyebrow } from "./ui";

const products = new Map(
  catalogue.flatMap((category) =>
    category.subtypes.map((item) => [item.id, { category, item }] as const),
  ),
);
const storageKey = "baduz.quote-list.v1";
const contactTopics = [...divisions.map((division) => division.title), "General enquiry"];
const QuoteContext = createContext<{
  items: string[];
  toggle: (id: string) => void;
  clear: () => void;
  open: () => void;
} | null>(null);

export function quoteUrl(
  context: { division?: string; category?: string; subtype?: string; option?: string } = {},
) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(context)) if (value) params.set(key, value);
  if (context.category && !context.division) params.set("division", "industrial-supplies");
  return `/request-a-quote${params.size ? `?${params}` : ""}`;
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("QuoteProvider is required");
  return context;
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(stored))
        return Array.from(
          new Set(stored.filter((id): id is string => typeof id === "string" && products.has(id))),
        );
    } catch {
      // The list also works in memory when browser storage is unavailable.
    }
    return [];
  });
  const [open, setOpen] = useState(false);
  const toggle = (id: string) =>
    products.has(id) &&
    setItems((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  const clear = () => setItems([]);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      /* Storage may be disabled. */
    }
  }, [items]);
  return (
    <QuoteContext.Provider value={{ items, toggle, clear, open: () => setOpen(true) }}>
      {children}
      <QuoteListDrawer open={open} close={() => setOpen(false)} />
    </QuoteContext.Provider>
  );
}

function QuoteListDrawer({ open, close }: { open: boolean; close: () => void }) {
  const { items, toggle, clear } = useQuote();
  return (
    <Dialog open={open} close={close} title="Your quote list" className="drawer">
      {items.length ? (
        <>
          <p className="drawer-intro">
            {items.length} {items.length === 1 ? "item" : "items"} ready to include in one enquiry.
          </p>
          <ul className="quote-items">
            {items.map((id) => {
              const { category, item } = products.get(id)!;
              return (
                <li key={id}>
                  <div>
                    <span>{category.name}</span>
                    <strong>{item.name}</strong>
                  </div>
                  <button
                    type="button"
                    className="icon-button"
                    onClick={() => toggle(id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="drawer-actions">
            <Link
              className="button button-primary"
              to={quoteUrl({ division: "industrial-supplies" })}
              onClick={close}
            >
              Prepare enquiry <ArrowRight size={17} />
            </Link>
            <button className="quiet-button" type="button" onClick={clear}>
              Clear quote list
            </button>
          </div>
        </>
      ) : (
        <div className="empty drawer-empty">
          <ClipboardList size={38} />
          <h3>Your quote list is empty</h3>
          <p>
            Browse the catalogue and add the sub-types you’re interested in. They’ll appear here
            together for one enquiry.
          </p>
          <Link to="/industrial-supplies" className="button button-primary" onClick={close}>
            Browse catalogue <ArrowRight size={17} />
          </Link>
        </div>
      )}
    </Dialog>
  );
}

type SubmissionState = { status: "idle" | "sending" | "success" | "error"; message: string };

async function submitEnquiry(payload: Record<string, string>) {
  const response = await fetch("/api/enquiries.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = (await response.json().catch(() => ({}))) as { error?: string; message?: string };
  if (!response.ok) throw new Error(result.error ?? "We could not send your enquiry. Please try again.");
  return result;
}

function SubmissionFeedback({ state }: { state: SubmissionState }) {
  if (state.status === "idle") return null;
  return (
    <div className={`submission-feedback submission-${state.status}`} role="status" aria-live="polite">
      {state.status === "sending" ? <LoaderCircle size={19} className="submission-spinner" /> : <CheckCircle2 size={19} />}
      <span>{state.message}</span>
    </div>
  );
}

export function ContactEnquiry() {
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle", message: "" });

  async function sendContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(
      [...new FormData(form).entries()].map(([key, value]) => [key, String(value).trim()]),
    );
    setSubmission({ status: "sending", message: "Sending your enquiry securely…" });
    try {
      await submitEnquiry({ ...values, formType: "contact" });
      form.reset();
      setSubmission({ status: "success", message: "Thank you. Your enquiry has been sent to Baduz. Our team will review it and get back to you." });
    } catch (error) {
      setSubmission({ status: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <div className="contact-enquiry" id="contact-enquiry">
      <h2>Enquiry form</h2>
      <p id="contact-form-note">Send your enquiry directly to the Baduz team.</p>
      <form onSubmit={sendContact} aria-describedby="contact-form-note">
        <div className="fields">
          <label className="field">
            <span>Full name *</span>
            <input name="Full name" autoComplete="name" required maxLength={120} pattern={String.raw`.*\S.*`} />
          </label>
          <label className="field">
            <span>Company *</span>
            <input name="Company" autoComplete="organization" required maxLength={140} pattern={String.raw`.*\S.*`} />
          </label>
          <label className="field">
            <span>Email *</span>
            <input name="Email" type="email" autoComplete="email" required maxLength={160} />
          </label>
          <label className="field">
            <span>Telephone *</span>
            <input name="Telephone" type="tel" autoComplete="tel" required pattern={telephonePattern} title="Enter a telephone number with 7–24 characters." maxLength={24} />
          </label>
          <label className="field contact-topic">
            <span>What is your enquiry about? *</span>
            <select name="Enquiry topic" required defaultValue="">
              <option value="" disabled>Select a topic</option>
              {contactTopics.map((topic) => <option key={topic}>{topic}</option>)}
            </select>
          </label>
          <label className="field contact-requirement">
            <span>Tell us what you need *</span>
            <textarea name="Requirement" required rows={2} maxLength={2000} />
          </label>
        </div>
        <label className="consent">
          <input name="consent" type="checkbox" required />
          <span>I have read the <Link to="/privacy" target="_blank" rel="noreferrer">Privacy Policy</Link>. *</span>
        </label>
        <div className="form-honeypot" aria-hidden="true">
          <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <SubmissionFeedback state={submission} />
        <div className="contact-enquiry-actions">
          <button className="button button-primary" type="submit" disabled={submission.status === "sending"}>
            {submission.status === "sending" ? "Sending…" : "Send enquiry"} <ArrowRight size={17} />
          </button>
          <Link className="text-link" to="/request-a-quote">Need a detailed quote? <ArrowRight size={16} /></Link>
        </div>
      </form>
    </div>
  );
}

const telephonePattern = String.raw`(?=(?:\D*\d){7})[+0-9\(\) .\-]{7,24}`;

type Field = {
  name: string;
  label: string;
  type?: "text" | "number" | "textarea";
  options?: string[];
  required?: boolean;
};
const details: Record<string, Field[]> = {
  "industrial-supplies": [
    { name: "product", label: "Product name or description", required: true },
    { name: "quantity", label: "Quantity", type: "number" },
    { name: "specifications", label: "Specifications", type: "textarea" },
  ],
  engineering: [
    {
      name: "discipline",
      label: "Discipline",
      options: engineering.map((item) => item.title),
      required: true,
    },
    { name: "requirement", label: "Technical requirement", required: true },
    { name: "project", label: "Project description", type: "textarea", required: true },
  ],
  construction: [
    { name: "projectType", label: "Project type", required: true },
    { name: "location", label: "Project location", required: true },
    {
      name: "stage",
      label: "Project stage",
      options: lifecycle.map((item) => item.title),
      required: true,
    },
    { name: "timeline", label: "Timeline" },
    { name: "method", label: "Delivery method", options: delivery.map((item) => item.title) },
    { name: "scope", label: "Scope of work", type: "textarea", required: true },
  ],
  fabrication: [
    {
      name: "structure",
      label: "Structure type",
      options: fabrication.map((item) => item.title),
      required: true,
    },
    { name: "application", label: "Intended application", required: true },
    { name: "dimensions", label: "Approximate dimensions" },
    { name: "units", label: "Number of units", type: "number" },
    { name: "location", label: "Project location", required: true },
    { name: "layout", label: "Layout requirements", type: "textarea" },
  ],
};

function DetailField({ field, prefill = "" }: { field: Field; prefill?: string }) {
  const id = `quote-${field.name}`;
  return (
    <label className={`field${field.type === "textarea" ? " field-full" : ""}`} htmlFor={id}>
      <span>
        {field.label}
        {field.required ? " *" : ""}
      </span>
      {field.options ? (
        <select
          id={id}
          name={field.label}
          required={field.required}
          defaultValue={field.options.includes(prefill) ? prefill : ""}
        >
          <option value="">Select an option</option>
          {field.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea id={id} name={field.label} required={field.required} rows={4} maxLength={2000} />
      ) : (
        <input
          id={id}
          name={field.label}
          required={field.required}
          type={field.type ?? "text"}
          defaultValue={prefill}
          min={field.type === "number" ? 1 : undefined}
          maxLength={field.type === "number" ? undefined : 180}
        />
      )}
    </label>
  );
}

export function QuotePage() {
  const [params] = useSearchParams();
  return <QuoteForm key={params.toString()} params={params} />;
}

function QuoteForm({ params }: { params: URLSearchParams }) {
  const { items, open } = useQuote();
  const requestedCategory = catalogue.find((item) => item.id === params.get("category"));
  const [division, setDivision] = useState<string>(
    () => divisions.find((item) => item.id === params.get("division"))?.id ?? "industrial-supplies",
  );
  const [categoryId, setCategory] = useState(requestedCategory?.id ?? "");
  const [subtype, setSubtype] = useState(
    () => requestedCategory?.subtypes.find((item) => item.id === params.get("subtype"))?.id ?? "",
  );
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle", message: "" });
  const category = catalogue.find((item) => item.id === categoryId);
  const selectedSubtype = category?.subtypes.find((item) => item.id === subtype);
  const isSupplies = division === "industrial-supplies";

  async function sendQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(
      [...new FormData(form).entries()].map(([key, value]) => [key, String(value).trim()]),
    );
    const quoteItems = items.map((id) => {
      const record = products.get(id);
      return record ? `${record.category.name} / ${record.item.name}` : "";
    }).filter(Boolean);
    const payload: Record<string, string> = {
      ...values,
      formType: "quote",
      Division: divisions.find((item) => item.id === division)?.title ?? division,
      Category: category?.name ?? "",
      "Sub-type": selectedSubtype?.name ?? "",
      "Quote list": quoteItems.join("\n"),
    };
    setSubmission({ status: "sending", message: "Sending your quotation request securely…" });
    try {
      await submitEnquiry(payload);
      form.reset();
      setSubmission({ status: "success", message: "Your quotation request has been sent to Baduz. Thank you. The team will review your requirements and contact you." });
    } catch (error) {
      setSubmission({ status: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <>
      <Breadcrumbs crumbs={[{ label: "Request a Quote" }]} />
      <section className="page-banner">
        <div className="wrap page-banner-content">
          <Eyebrow>Tell us what you need</Eyebrow>
          <h1>Request a Quote</h1>
          <p>
            Share what you need to source, design, build or adapt. Add the details that will help
            Baduz understand your requirement.
          </p>
        </div>
      </section>
      <section className="section wrap quote-layout">
        <form className="quote-form" onSubmit={sendQuote}>
          <fieldset>
            <legend>01 / Your requirement</legend>
            <div className="fields">
              <label className="field field-full">
                <span>Division *</span>
                <select
                  name="Division"
                  value={division}
                  onChange={(event) => setDivision(event.target.value)}
                >
                  {divisions.map((option) => (
                    <option value={option.id} key={option.id}>
                      {option.title}
                    </option>
                  ))}
                </select>
              </label>
              {isSupplies && (
                <>
                  <label className="field">
                    <span>Category</span>
                    <select
                      value={categoryId}
                      onChange={(event) => {
                        setCategory(event.target.value);
                        setSubtype("");
                      }}
                    >
                      <option value="">Select a category</option>
                      {catalogue.map((item) => (
                        <option value={item.id} key={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>Sub-type</span>
                    <select
                      value={subtype}
                      disabled={!category}
                      onChange={(event) => setSubtype(event.target.value)}
                    >
                      <option value="">
                        {category ? "Select a sub-type" : "Choose a category first"}
                      </option>
                      {category?.subtypes.map((item) => (
                        <option value={item.id} key={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              {details[division].map((field) => (
                <DetailField
                  key={`${division}-${field.name}${field.name === "product" ? subtype : ""}`}
                  field={
                    field.name === "product" && items.length ? { ...field, required: false } : field
                  }
                  prefill={
                    field.name === "product"
                      ? selectedSubtype?.name
                      : ["discipline", "structure", "stage"].includes(field.name)
                        ? (params.get("option") ?? "")
                        : undefined
                  }
                />
              ))}
              {(division === "construction" || division === "fabrication") && (
                <div className="attachments-note field-full">
                  <FileText size={18} />
                  <span>Please describe any drawings or supporting documents in the notes field. Secure file uploads can be enabled as a separate step.</span>
                </div>
              )}
            </div>
          </fieldset>
          <fieldset>
            <legend>02 / Your details</legend>
            <div className="fields">
              <label className="field">
                <span>Full name *</span>
                <input name="Full name" autoComplete="name" required maxLength={120} />
              </label>
              <label className="field">
                <span>Company *</span>
                <input name="Company" autoComplete="organisation" required maxLength={140} />
              </label>
              <label className="field">
                <span>Email *</span>
                <input name="Email" type="email" autoComplete="email" required maxLength={160} />
              </label>
              <label className="field">
                <span>Telephone *</span>
                <input
                  name="Telephone"
                  type="tel"
                  autoComplete="tel"
                  required
                  pattern={telephonePattern}
                  title="Enter a telephone number with 7–24 characters."
                  maxLength={24}
                />
              </label>
              <label className="field field-full">
                <span>Additional notes</span>
                <textarea name="Additional notes" rows={4} maxLength={2000} />
              </label>
            </div>
          </fieldset>
          <label className="consent">
            <input name="consent" type="checkbox" required />
            <span>
              I have read the{" "}
              <Link to="/privacy" target="_blank" rel="noreferrer">
                Privacy Policy
              </Link>{" "}
              and agree to the use of these details to review this enquiry. *
            </span>
          </label>
          <div className="form-honeypot" aria-hidden="true">
            <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <SubmissionFeedback state={submission} />
          <button type="submit" className="button button-primary" disabled={submission.status === "sending"}>
            {submission.status === "sending" ? "Sending…" : "Send quotation request"} <ArrowRight size={17} />
          </button>
        </form>
        <aside className="quote-aside">
          <ClipboardList size={26} />
          <h2>Your quote list</h2>
          {items.length && isSupplies ? (
            <ul>
              {items.map((id) => (
                <li key={id}>{products.get(id)?.item.name}</li>
              ))}
            </ul>
          ) : (
            <p>
              {isSupplies
                ? "Add sub-types from the catalogue to include multiple products in one enquiry."
                : "Saved products can be included in an Industrial Supplies enquiry."}
            </p>
          )}
          <button className="button button-outline" type="button" onClick={open}>
            Open quote list ({items.length})
          </button>
          {selectedSubtype && isSupplies && (
            <p className="quote-context">
              <strong>Selected sub-type</strong>
              {category?.name} / {selectedSubtype.name}
            </p>
          )}
        </aside>
      </section>
    </>
  );
}
