"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

interface FormState {
  name: string;
  company: string;
  email: string;
  country: string;
  shipments: string;
  method: string;
  /** honeypot field — real users never fill this in; bots often do */
  website: string;
}

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  country: "",
  shipments: "",
  method: "",
  website: "",
};

const countries = ["United States", "Canada", "United Kingdom", "Germany", "France", "Pakistan", "Other"];
const shipmentRanges = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];
const classificationMethods = [
  "In-house team, manual",
  "Customs broker",
  "Legacy tariff software",
  "Mix of the above",
  "No formal process",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

export function Waitlist() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [fieldError, setFieldError] = useState<string>("");

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldError("");
    setErrorMessage("");

    if (!form.name.trim() || !form.company.trim() || !form.email.trim()) {
      setFieldError("Please fill in your name, company, and business email.");
      return;
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      setFieldError("That email address doesn't look right — please double-check it.");
      return;
    }
    if (form.website) {
      // honeypot triggered — silently succeed without submitting, so bots
      // don't learn their submission was rejected.
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const inputStyle: React.CSSProperties = {
    background: "var(--bg-alt)",
    border: "1px solid var(--border)",
    color: "var(--text)",
  };
  const labelCls = "block text-[13px] font-medium mb-1.5";
  const isSubmitting = status === "submitting";

  return (
    <section id="waitlist" className="px-6 py-24">
      <div className="max-w-2xl mx-auto">
        <SectionLabel
          center
          eyebrow="Early access"
          title="Join the Qoastra waitlist"
          sub="Tell us about your trade volume so we can tailor onboarding when your access opens."
        />
        <Reveal>
          <Card hover={false} className="!p-8 sm:!p-10">
            {status === "success" ? (
              <div className="text-center py-10 animate-fadeIn" role="status">
                <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center mb-5" style={{ background: "var(--blue-soft)" }}>
                  <CheckCircle2 size={26} style={{ color: "var(--blue)" }} />
                </div>
                <h3 className="text-xl font-semibold">You&apos;re on the list</h3>
                <p className="mt-2 text-[14.5px]" style={{ color: "var(--text-muted)" }}>
                  We&apos;ll reach out at {form.email} as early access opens up.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot field: hidden from real users, visible to naive bots */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={update("website")}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelCls}>Full name</label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={update("name")}
                      className="focus-ring w-full rounded-lg px-4 py-2.5 text-[14.5px]"
                      style={inputStyle}
                      placeholder="Ayesha Khan"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className={labelCls}>Company</label>
                    <input
                      id="company"
                      required
                      value={form.company}
                      onChange={update("company")}
                      className="focus-ring w-full rounded-lg px-4 py-2.5 text-[14.5px]"
                      style={inputStyle}
                      placeholder="Company name"
                      autoComplete="organization"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelCls}>Business email</label>
                  <input
                    id="email"
                    required
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    className="focus-ring w-full rounded-lg px-4 py-2.5 text-[14.5px]"
                    style={inputStyle}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="country" className={labelCls}>Country</label>
                    <select
                      id="country"
                      value={form.country}
                      onChange={update("country")}
                      className="focus-ring w-full rounded-lg px-4 py-2.5 text-[14.5px]"
                      style={inputStyle}
                    >
                      <option value="">Select country</option>
                      {countries.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="shipments" className={labelCls}>Monthly import shipments</label>
                    <select
                      id="shipments"
                      value={form.shipments}
                      onChange={update("shipments")}
                      className="focus-ring w-full rounded-lg px-4 py-2.5 text-[14.5px]"
                      style={inputStyle}
                    >
                      <option value="">Select range</option>
                      {shipmentRanges.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="method" className={labelCls}>Current classification method</label>
                  <select
                    id="method"
                    value={form.method}
                    onChange={update("method")}
                    className="focus-ring w-full rounded-lg px-4 py-2.5 text-[14.5px]"
                    style={inputStyle}
                  >
                    <option value="">Select method</option>
                    {classificationMethods.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {(fieldError || (status === "error" && errorMessage)) && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 text-[13.5px] px-4 py-3 rounded-lg"
                    style={{ background: "rgba(220,38,38,0.08)", color: "#B42318" }}
                  >
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <span>{fieldError || errorMessage}</span>
                  </div>
                )}

                <Button type="submit" className="w-full !py-4" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Submitting…
                    </>
                  ) : (
                    <>
                      Request early access <ArrowRight size={16} />
                    </>
                  )}
                </Button>
                <p className="text-[12px] text-center" style={{ color: "var(--text-faint)" }}>
                  No spam. We&apos;ll only email you about Qoastra early access.
                </p>
              </form>
            )}
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
