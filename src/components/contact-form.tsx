"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const interests = [
  "Buying",
  "Selling",
  "Investing",
  "Relocating",
  "Veterans",
  "Something else",
];

const fieldClass =
  "h-11 rounded-md bg-paper px-3 text-base md:text-base";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setErrors({});
    setMessage("");
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await response.json()) as {
        ok?: boolean;
        error?: string;
        errors?: Record<string, string>;
      };
      if (body.errors) {
        setErrors(body.errors);
        setStatus("error");
        setMessage("Please check the highlighted fields.");
        return;
      }
      if (!response.ok || !body.ok) {
        setStatus("error");
        setMessage(
          body.error ??
            "The message could not be sent. Please call or email Kat.",
        );
        return;
      }
      setStatus("sent");
      setMessage("Thank you. Kat will be in touch.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("The form could not be sent. Please call or email Kat.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={fieldClass}
        />
        {errors.name ? (
          <p id="name-error" className="text-sm text-clay">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id="email-error" className="text-sm text-clay">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
          />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="interest">I am interested in</Label>
        <select
          id="interest"
          name="interest"
          defaultValue=""
          aria-invalid={errors.interest ? true : undefined}
          aria-describedby={errors.interest ? "interest-error" : undefined}
          className="h-11 w-full rounded-md border border-input bg-paper px-3 text-base text-ink outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">Choose one</option>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
        {errors.interest ? (
          <p id="interest-error" className="text-sm text-clay">
            {errors.interest}
          </p>
        ) : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">How can Kat help?</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="min-h-36 rounded-md bg-paper px-3 py-3 text-base md:text-base"
        />
        {errors.message ? (
          <p id="message-error" className="text-sm text-clay">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          disabled={status === "sending"}
          className="h-12 rounded-full bg-teal px-6 text-base font-bold text-white hover:brightness-95"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p className="text-sm text-muted-foreground">
          Or call{" "}
          <a className="underline underline-offset-4" href="tel:+15124841324">
            512-484-1324
          </a>
          .
        </p>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={
          status === "error"
            ? "text-sm text-clay"
            : "text-sm text-cedar"
        }
      >
        {message}
      </p>
    </form>
  );
}
