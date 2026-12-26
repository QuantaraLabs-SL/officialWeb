"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { emailjsConfig } from "./config";
import { isEmailjsConfigured } from "@/lib/emailjs";
import { site } from "@/content/site";

const channels = [
  "Social Media",
  "Search Engine Optimization (SEO)",
  "Paid Advertising",
  "Content Marketing",
  "None yet",
];

type Fields = {
  name: string;
  business: string;
  industry: string;
  website: string;
  budget: string;
  goal: string;
  message: string;
  email: string;
  phone: string;
};

const initial: Fields = {
  name: "",
  business: "",
  industry: "",
  website: "",
  budget: "",
  goal: "",
  message: "",
  email: "",
  phone: "",
};

type Errors = Partial<Record<keyof Fields | "channels", string>>;

function validate(
  values: Fields,
  selected: string[],
  preference: "Email" | "WhatsApp",
): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (values.business.trim().length < 2)
    errors.business = "Enter your business name.";
  if (!values.industry) errors.industry = "Select an industry.";
  if (!values.goal) errors.goal = "Select your primary objective.";
  if (values.message.trim().length < 10)
    errors.message = "Please describe what you want to improve.";
  if (!selected.length)
    errors.channels = "Select your current marketing channels, or choose None yet.";
  if (values.website.trim() && !/^https?:\/\/.+/i.test(values.website.trim()))
    errors.website = "Enter a website URL starting with http:// or https://.";
  if (preference === "Email") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      errors.email = "Enter a valid email address.";
  } else if (values.phone.trim().length < 7) {
    errors.phone = "Enter a WhatsApp number.";
  }
  return errors;
}

export function GrowthForm() {
  const [values, setValues] = useState<Fields>(initial);
  const [selected, setSelected] = useState<string[]>([]);
  const [preference, setPreference] = useState<"Email" | "WhatsApp">("Email");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const result = useRef<HTMLDivElement>(null);
  const lock = useRef(false);

  function change(key: keyof Fields, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    setWhatsappUrl("");
    const nextErrors = validate(values, selected, preference);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setState("error");
      setMessage("Please check the highlighted fields.");
      window.setTimeout(() => result.current?.focus(), 0);
      return;
    }
    const params = {
      name: values.name.trim(),
      email: values.email.trim(),
      business_name: values.business.trim(),
      industry: values.industry,
      website: values.website.trim() || "N/A",
      budget: values.budget || "Not decided",
      marketing_channels: selected.join(", "),
      growth_goal: values.goal,
      message: values.message.trim(),
      contact_preference: preference,
      phone: values.phone.trim(),
    };
    if (preference === "WhatsApp") {
      const text =
        "Hi Quantara Social, I'd like to discuss growing my business.\n\n" +
        Object.entries(params)
          .map(([key, value]) => key.replaceAll("_", " ") + ": " + value)
          .join("\n");
      setWhatsappUrl(site.whatsapp + "?text=" + encodeURIComponent(text));
      setState("idle");
      setMessage("");
      return;
    }
    if (!isEmailjsConfigured(emailjsConfig)) {
      setState("error");
      setMessage(
        "Online enquiry delivery is not configured. Please contact us directly or choose WhatsApp.",
      );
      window.setTimeout(() => result.current?.focus(), 0);
      return;
    }
    lock.current = true;
    setState("sending");
    setMessage("");
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        params,
        emailjsConfig.publicKey,
      );
      setState("success");
      setValues(initial);
      setSelected([]);
    } catch {
      setState("error");
      setMessage(
        "We could not send your enquiry. Your entries have been kept; please try again or contact us directly.",
      );
      window.setTimeout(() => result.current?.focus(), 0);
    } finally {
      lock.current = false;
    }
  }

  if (state === "success")
    return (
      <div className="form-card form-success" role="status">
        <CheckCircle2 size={36} />
        <h2>Thank you. Your marketing enquiry has been received.</h2>
        <p>We will review your goals and get in touch about next steps.</p>
        <button
          className="cta secondary"
          onClick={() => {
            setSelected([]);
            setValues(initial);
            setState("idle");
          }}
        >
          Send another enquiry
        </button>
      </div>
    );

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <span className="error-text" id={key + "-error"}>
        {errors[key]}
      </span>
    ) : null;

  return (
    <form
      className="form-card"
      noValidate
      onSubmit={submit}
      aria-busy={state === "sending"}
    >
      <h2>Discuss your growth goals</h2>
      {state === "error" && (
        <div
          role="alert"
          tabIndex={-1}
          ref={result}
          className="form-feedback"
          style={{ marginBottom: 20 }}
        >
          {message}
        </div>
      )}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="growth-name">Your name *</label>
          <input
            id="growth-name"
            name="name"
            autoComplete="name"
            maxLength={160}
            value={values.name}
            onChange={(e) => change("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {fieldError("name")}
        </div>
        <div className="field">
          <label htmlFor="growth-business">Business name *</label>
          <input
            id="growth-business"
            name="business"
            autoComplete="organization"
            maxLength={160}
            value={values.business}
            onChange={(e) => change("business", e.target.value)}
            aria-invalid={Boolean(errors.business)}
            aria-describedby={errors.business ? "business-error" : undefined}
          />
          {fieldError("business")}
        </div>
        <div className="field">
          <label htmlFor="growth-industry">Industry *</label>
          <select
            id="growth-industry"
            name="industry"
            value={values.industry}
            onChange={(e) => change("industry", e.target.value)}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? "industry-error" : undefined}
          >
            <option value="">Select industry</option>
            {[
              "Retail",
              "Logistics",
              "Manufacturing",
              "Services",
              "E-commerce",
              "Other",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          {fieldError("industry")}
        </div>
        <div className="field">
          <label htmlFor="growth-website">Website (optional)</label>
          <input
            id="growth-website"
            name="website"
            type="url"
            placeholder="https://yourbusiness.com"
            value={values.website}
            onChange={(e) => change("website", e.target.value)}
            aria-invalid={Boolean(errors.website)}
            aria-describedby={errors.website ? "website-error" : undefined}
          />
          {fieldError("website")}
        </div>
        <div className="field">
          <label htmlFor="growth-budget">Estimated monthly budget (USD)</label>
          <select
            id="growth-budget"
            name="budget"
            value={values.budget}
            onChange={(e) => change("budget", e.target.value)}
          >
            <option value="">Not decided</option>
            {["Under $500", "$500 - $2,000", "$2,000 - $5,000", "$5,000+"].map(
              (item) => (
                <option key={item}>{item}</option>
              ),
            )}
          </select>
        </div>
        <div className="field">
          <label htmlFor="growth-goal">Primary objective *</label>
          <select
            id="growth-goal"
            name="goal"
            value={values.goal}
            onChange={(e) => change("goal", e.target.value)}
            aria-invalid={Boolean(errors.goal)}
            aria-describedby={errors.goal ? "goal-error" : undefined}
          >
            <option value="">Select your goal</option>
            {[
              "Brand Awareness",
              "Lead Generation",
              "Sales",
              "Customer Retention",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          {fieldError("goal")}
        </div>
        <fieldset className="field full" style={{ border: 0, padding: 0 }}>
          <legend style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>
            Current marketing channels *
          </legend>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 20px" }}>
            {channels.map((channel) => (
              <label
                key={channel}
                style={{
                  display: "flex",
                  gap: 7,
                  alignItems: "center",
                  fontWeight: 400,
                }}
              >
                <input
                  style={{
                    width: 17,
                    minHeight: 17,
                    accentColor: "var(--color-blue)",
                  }}
                  type="checkbox"
                  checked={selected.includes(channel)}
                  onChange={() => {
                    setSelected((previous) =>
                      previous.includes(channel)
                        ? previous.filter((item) => item !== channel)
                        : channel === "None yet"
                          ? [channel]
                          : [
                              ...previous.filter((item) => item !== "None yet"),
                              channel,
                            ],
                    );
                    setErrors((current) => ({ ...current, channels: undefined }));
                  }}
                />
                {channel}
              </label>
            ))}
          </div>
          {fieldError("channels")}
        </fieldset>
        <div className="field full">
          <label htmlFor="growth-message">
            What would you like to improve? *
          </label>
          <textarea
            id="growth-message"
            name="message"
            rows={4}
            maxLength={2000}
            value={values.message}
            onChange={(e) => change("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {fieldError("message")}
        </div>
        <div className="field">
          <label htmlFor="growth-preference">Preferred contact method</label>
          <select
            id="growth-preference"
            value={preference}
            onChange={(e) => {
              setPreference(e.target.value as "Email" | "WhatsApp");
              setWhatsappUrl("");
            }}
          >
            <option>Email</option>
            <option>WhatsApp</option>
          </select>
        </div>
        {preference === "Email" ? (
          <div className="field">
            <label htmlFor="growth-email">Email *</label>
            <input
              id="growth-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => change("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {fieldError("email")}
          </div>
        ) : (
          <div className="field">
            <label htmlFor="growth-phone">WhatsApp number *</label>
            <input
              id="growth-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => change("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {fieldError("phone")}
          </div>
        )}
        <div className="field full">
          <button
            type="submit"
            className="cta primary"
            disabled={state === "sending"}
          >
            {state === "sending"
              ? "Sending…"
              : preference === "Email"
                ? "Send marketing enquiry"
                : "Prepare WhatsApp message"}{" "}
            <ArrowRight size={17} />
          </button>
          {whatsappUrl && (
            <div role="status">
              <p>
                Your message is ready. Open WhatsApp and send it to complete the
                enquiry.
              </p>
              <a
                className="text-link"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp <ArrowRight size={15} />
              </a>
            </div>
          )}
          <p style={{ fontSize: 12 }}>
            Your details are used to respond to your enquiry. Read our{" "}
            <a href="/privacy" className="text-link">
              privacy notice
            </a>
            . Prefer direct contact?{" "}
            <a className="text-link" href={"mailto:" + site.email}>
              Email us
            </a>{" "}
            or{" "}
            <a
              className="text-link"
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              message us on WhatsApp
            </a>
            .
          </p>
        </div>
      </div>
    </form>
  );
}
