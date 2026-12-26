"use client";
import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { emailjsConfig } from "./config";
import { isEmailjsConfigured } from "@/lib/emailjs";
import { site, services } from "@/content/site";
type Fields = {
  name: string;
  business: string;
  email: string;
  challenge: string;
  interest: string;
};
const initial: Fields = {
  name: "",
  business: "",
  email: "",
  challenge: "",
  interest: "",
};
type Errors = Partial<Record<keyof Fields, string>>;
function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (v.business.trim().length < 2) e.business = "Enter your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Enter a valid email address.";
  if (v.challenge.trim().length < 10)
    e.challenge = "Please describe the problem in at least 10 characters.";
  return e;
}
export default function ContactForm() {
  const [values, setValues] = useState<Fields>(initial),
    [errors, setErrors] = useState<Errors>({}),
    [state, setState] = useState<"idle" | "sending" | "success" | "error">(
      "idle",
    ),
    [message, setMessage] = useState("");
  const result = useRef<HTMLDivElement>(null),
    lock = useRef(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const q = new URLSearchParams(window.location.search);
      const interest = q.get("service");
      const challenge = q.get("bottleneck");
      setValues((v) => ({
        ...v,
        interest:
          interest === "diagnostic"
            ? "Business Diagnostic"
            : interest === "social"
              ? "Quantara Social"
              : services.find((s) => s.slug === interest)?.name || v.interest,
        challenge: challenge?.slice(0, 2000) || v.challenge,
      }));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (state === "success" || state === "error") result.current?.focus();
  }, [state]);
  function change(k: keyof Fields, v: string) {
    setValues((old) => ({ ...old, [k]: v }));
    setErrors((old) => ({ ...old, [k]: undefined }));
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setState("error");
      setMessage("Please check the highlighted fields.");
      return;
    }
    if (!isEmailjsConfigured(emailjsConfig)) {
      setState("error");
      setMessage(
        "Online enquiry delivery is not configured. Please email or message us directly using the contact details on this page.",
      );
      return;
    }
    lock.current = true;
    setState("sending");
    setMessage("");
    try {
      const params = {
        name: values.name.trim(),
        email: values.email.trim(),
        business: values.business.trim(),
        type: values.interest || "Not specified",
        otherDetails: values.interest || "N/A",
        challenge: values.challenge.trim(),
        method: "Email",
        whatsappNumber: "N/A",
        service_interest: values.interest || "Not specified",
      };
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        params,
        emailjsConfig.publicKey,
      );
      setState("success");
      setValues(initial);
      if (emailjsConfig.autoReplyTemplateId) {
        try {
          await emailjs.send(
            emailjsConfig.serviceId,
            emailjsConfig.autoReplyTemplateId,
            params,
            emailjsConfig.publicKey,
          );
        } catch {
          /* Admin enquiry already delivered. */
        }
      }
    } catch {
      setState("error");
      setMessage(
        "We couldn't send your enquiry. Your entries have been kept. Please try again or email us directly.",
      );
    } finally {
      lock.current = false;
    }
  }
  if (state === "success")
    return (
      <div
        className="form-card form-success"
        ref={result}
        tabIndex={-1}
        role="status"
      >
        <CheckCircle2 size={38} />
        <h2>Thank you. Your discovery call request has been received.</h2>
        <p>
          We’ll review the details you shared and contact you to discuss the
          next step.
        </p>
        <button className="cta secondary" onClick={() => setState("idle")}>
          Send another enquiry
        </button>
        <Link href="/" className="text-link">
          Return to homepage
        </Link>
      </div>
    );
  const field = (
    key: "name" | "business" | "email",
    label: string,
    placeholder: string,
    type = "text",
  ) => (
    <div className="field">
      <label htmlFor={key}>{label} *</label>
      <input
        id={key}
        name={key}
        type={type}
        required
        autoComplete={
          key === "business"
            ? "organization"
            : key === "name"
              ? "name"
              : "email"
        }
        value={values[key]}
        maxLength={key === "email" ? 254 : 160}
        placeholder={placeholder}
        onChange={(e) => change(key, e.target.value)}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? key + "-error" : undefined}
      />
      {errors[key] && (
        <span className="error-text" id={key + "-error"}>
          {errors[key]}
        </span>
      )}
    </div>
  );
  return (
    <form
      className="form-card"
      noValidate
      onSubmit={submit}
      aria-busy={state === "sending"}
    >
      <h2>Request a discovery call</h2>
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
        {field("name", "Your name", "e.g. Alex Perera")}
        {field("business", "Business or company name", "Your business")}
        {field("email", "Email address", "you@company.com", "email")}
        <div className="field">
          <label htmlFor="interest">Area of interest (optional)</label>
          <select
            id="interest"
            value={values.interest}
            onChange={(e) => change("interest", e.target.value)}
          >
            <option value="">Not sure yet</option>
            <option>Business Diagnostic</option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            <option>Quantara Social</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="challenge">
            What problem are you trying to solve? *
          </label>
          <textarea
            id="challenge"
            required
            rows={5}
            maxLength={2000}
            value={values.challenge}
            onChange={(e) => change("challenge", e.target.value)}
            aria-invalid={Boolean(errors.challenge)}
            aria-describedby={errors.challenge ? "challenge-error" : undefined}
            placeholder="Briefly describe where your team loses time or what you want to improve."
          />
          <span className="error-text" id="challenge-error">
            {errors.challenge}
          </span>
        </div>
        <div className="field full">
          <button
            type="submit"
            className="cta primary"
            disabled={state === "sending"}
          >
            {state === "sending"
              ? "Sending request…"
              : "Request a discovery call"}{" "}
            <ArrowRight size={17} />
          </button>
          <p style={{ fontSize: 12 }}>
            Your details are used to respond to your enquiry. See our{" "}
            <Link className="text-link" href="/privacy">
              privacy notice
            </Link>
            . Please avoid sharing confidential business data.
          </p>
        </div>
      </div>
      <p style={{ fontSize: 13, marginTop: 16 }}>
        Prefer direct contact?{" "}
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
    </form>
  );
}
