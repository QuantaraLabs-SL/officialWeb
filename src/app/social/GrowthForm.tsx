"use client";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { emailjsConfig } from "./config";
import { site } from "@/content/site";

const channels = [
  "Social Media",
  "Search Engine Optimization (SEO)",
  "Paid Advertising",
  "Content Marketing",
  "None yet",
];
export function GrowthForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [preference, setPreference] = useState<"Email" | "WhatsApp">("Email");
  const [state, setState] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const lock = useRef(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    setError("");
    setWhatsappUrl("");
    if (!selected.length) {
      setError("Select your current marketing channels, or choose None yet.");
      return;
    }
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) || "").trim();
    const params = {
      name: field("name"),
      email: field("email"),
      business_name: field("business"),
      industry: field("industry"),
      website: field("website") || "N/A",
      budget: field("budget") || "Not decided",
      marketing_channels: selected.join(", "),
      growth_goal: field("goal"),
      message: field("message"),
      contact_preference: preference,
      phone: field("phone"),
    };
    if (preference === "WhatsApp") {
      const message =
        "Hi Quantara Social, I'd like to discuss growing my business.\n\n" +
        Object.entries(params)
          .map(([key, value]) => key.replaceAll("_", " ") + ": " + value)
          .join("\n");
      setWhatsappUrl(site.whatsapp + "?text=" + encodeURIComponent(message));
      return;
    }
    if (
      !emailjsConfig.serviceId ||
      !emailjsConfig.templateId ||
      !emailjsConfig.publicKey
    ) {
      setError(
        "Online enquiry delivery is not configured. Please contact us directly or choose WhatsApp.",
      );
      return;
    }
    lock.current = true;
    setState("sending");
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        params,
        emailjsConfig.publicKey,
      );
      setState("success");
    } catch {
      setError(
        "We could not send your enquiry. Your entries have been kept; please try again or contact us directly.",
      );
      setState("idle");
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
            setState("idle");
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  return (
    <form className="form-card" onSubmit={submit}>
      <h2>Discuss your growth goals</h2>
      {error && (
        <div
          role="alert"
          className="form-feedback"
          style={{ marginBottom: 20 }}
        >
          {error}
        </div>
      )}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="growth-name">Your name *</label>
          <input
            id="growth-name"
            name="name"
            required
            autoComplete="name"
            maxLength={160}
          />
        </div>
        <div className="field">
          <label htmlFor="growth-business">Business name *</label>
          <input
            id="growth-business"
            name="business"
            required
            autoComplete="organization"
            maxLength={160}
          />
        </div>
        <div className="field">
          <label htmlFor="growth-industry">Industry *</label>
          <select id="growth-industry" name="industry" required defaultValue="">
            <option value="" disabled>
              Select industry
            </option>
            {[
              "Retail",
              "Logistics",
              "Manufacturing",
              "Services",
              "E-commerce",
              "Other",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="growth-website">Website (optional)</label>
          <input
            id="growth-website"
            name="website"
            type="url"
            placeholder="https://yourbusiness.com"
          />
        </div>
        <div className="field">
          <label htmlFor="growth-budget">Estimated monthly budget (USD)</label>
          <select id="growth-budget" name="budget" defaultValue="">
            <option value="">Not decided</option>
            {["Under $500", "$500 - $2,000", "$2,000 - $5,000", "$5,000+"].map(
              (x) => (
                <option key={x}>{x}</option>
              ),
            )}
          </select>
        </div>
        <div className="field">
          <label htmlFor="growth-goal">Primary objective *</label>
          <select id="growth-goal" name="goal" required defaultValue="">
            <option value="" disabled>
              Select your goal
            </option>
            {[
              "Brand Awareness",
              "Lead Generation",
              "Sales",
              "Customer Retention",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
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
                  onChange={() =>
                    setSelected((previous) =>
                      previous.includes(channel)
                        ? previous.filter((x) => x !== channel)
                        : channel === "None yet"
                          ? [channel]
                          : [
                              ...previous.filter((x) => x !== "None yet"),
                              channel,
                            ],
                    )
                  }
                />
                {channel}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field full">
          <label htmlFor="growth-message">
            What would you like to improve? *
          </label>
          <textarea
            id="growth-message"
            name="message"
            rows={4}
            required
            maxLength={2000}
          />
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
              required
            />
          </div>
        ) : (
          <div className="field">
            <label htmlFor="growth-phone">WhatsApp number *</label>
            <input
              id="growth-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
            />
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
            .
          </p>
        </div>
      </div>
    </form>
  );
}
