"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(7, "Please provide a valid phone or WhatsApp number."),
  serviceInterest: z.enum([
    "free-community",
    "vip-trading",
    "copy-trading",
    "forex-education",
    "general-support",
  ]),
  capitalBracket: z.string().min(1, "Please select an option."),
  accountId: z.string().optional(),
  message: z
    .string()
    .min(10, "Please share a brief note about your enquiry (at least 10 characters)."),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

export function EnquiryForm({
  defaultService = "vip-trading",
}: {
  defaultService?: EnquiryValues["serviceInterest"];
}) {
  const [serverSuccess, setServerSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      serviceInterest: defaultService,
      capitalBracket: "$300 – $500 (VIP Eligibility)",
      accountId: "",
    },
  });

  async function onSubmit(data: EnquiryValues) {
    setServerError(null);
    setServerSuccess(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!response.ok) {
        setServerError(result.error ?? "Unable to submit enquiry. Please try again.");
        return;
      }

      setServerSuccess({
        referenceId: result.referenceId,
        message: result.message,
      });
      reset();
    } catch {
      setServerError("Network error while sending your enquiry. Please connect on WhatsApp or retry.");
    }
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-white/[0.08] bg-[#0B1120]/95 p-6 sm:p-8"
      noValidate
    >
      <div className="border-b border-white/[0.06] pb-5">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
          Direct Onboarding &amp; Verification Desk
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F5F7FA]">
          Submit an Enquiry or VIP Account Verification
        </h3>
        <p className="mt-1.5 text-sm text-[#94A3B8]">
          Use this form to verify your VIP Trading deposit ($300–$500), request Copy Trading setup ($2,000 min.), or ask questions about Forex Education.
        </p>
      </div>

      {serverSuccess ? (
        <div className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5 text-sm text-emerald-200">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="font-semibold text-emerald-300">
                Enquiry Received — Ref #{serverSuccess.referenceId}
              </p>
              <p className="mt-1 text-emerald-100/90">{serverSuccess.message}</p>
            </div>
          </div>
        </div>
      ) : null}

      {serverError ? (
        <div className="mt-6 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200">
          {serverError}
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="e.g. Karthik Reddy"
            {...register("fullName")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-[#060911] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#D4AF37]",
              errors.fullName ? "border-rose-500/70" : "border-white/10"
            )}
          />
          {errors.fullName ? (
            <p className="mt-1.5 text-xs text-rose-400">{errors.fullName.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-[#060911] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#D4AF37]",
              errors.email ? "border-rose-500/70" : "border-white/10"
            )}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            WhatsApp / Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-[#060911] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#D4AF37]",
              errors.phone ? "border-rose-500/70" : "border-white/10"
            )}
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs text-rose-400">{errors.phone.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="serviceInterest"
            className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            Service Pathway *
          </label>
          <select
            id="serviceInterest"
            {...register("serviceInterest")}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#060911] px-4 py-3 text-sm text-[#F5F7FA] outline-none transition-colors focus:border-[#D4AF37]"
          >
            <option value="vip-trading">VIP Trading ($300–$500 Deposit)</option>
            <option value="copy-trading">Copy Trading ($2,000 Minimum Capital)</option>
            <option value="forex-education">Forex Education &amp; Courses</option>
            <option value="free-community">Free Trading Community</option>
            <option value="general-support">General Desk Support</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="capitalBracket"
            className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            Intended Trading Capital *
          </label>
          <select
            id="capitalBracket"
            {...register("capitalBracket")}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#060911] px-4 py-3 text-sm text-[#F5F7FA] outline-none transition-colors focus:border-[#D4AF37]"
          >
            <option value="Exploring / Free Community">Exploring / Free Community</option>
            <option value="$300 – $500 (VIP Eligibility)">$300 – $500 (VIP Eligibility)</option>
            <option value="$500 – $1,999">$500 – $1,999</option>
            <option value="$2,000 – $10,000 (Copy Trading)">$2,000 – $10,000 (Copy Trading Eligible)</option>
            <option value="$10,000+ Institutional">$10,000+ Dedicated Allocation</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="accountId"
            className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            Broker Account ID (For VIP Verification)
          </label>
          <input
            id="accountId"
            type="text"
            placeholder="Optional — MT4/MT5 ID if already funded"
            {...register("accountId")}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#060911] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#D4AF37]"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
        >
          Message / Verification Details *
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us which service you are joining, your preferred session questions, or paste your verification details..."
          {...register("message")}
          className={cn(
            "mt-2 w-full rounded-lg border bg-[#060911] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#D4AF37]",
            errors.message ? "border-rose-500/70" : "border-white/10"
          )}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs text-rose-400">{errors.message.message}</p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-[#64748B]">
          Submissions are validated and routed securely via our Next.js enquiry endpoint.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-6 py-3 text-sm font-semibold text-[#060911] shadow-[0_8px_24px_rgba(212,175,55,0.22)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
