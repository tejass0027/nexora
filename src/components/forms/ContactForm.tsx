"use client";

import { submitContactMessage } from "@/app/actions/forms";
import { contactSchema } from "@/lib/forms/schemas";
import { contactRoleOptions } from "@/lib/forms/options";
import { ChoiceChips, TextAreaField, TextField } from "./fields";
import { FormShell } from "./FormShell";

export function ContactForm() {
  return (
    <FormShell
      action={submitContactMessage}
      schema={contactSchema}
      submitLabel="Send message"
      success={{
        title: (name) => (name ? `Thanks, ${name}.` : "Thank you."),
        body: "Your message has been received. We'll get back to you by email or phone.",
        next: [
          { label: "Back to home", href: "/" },
          { label: "Explore our services", href: "/services" },
        ],
      }}
    >
      {({ err, val }) => (
        <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
          <ChoiceChips name="role" label="I am a…" options={contactRoleOptions} defaultValue={val("role")} error={err("role")} />
          <TextField name="name" label="Your name" autoComplete="name" defaultValue={val("name")} error={err("name")} wide />
          <TextField name="email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" defaultValue={val("email")} error={err("email")} />
          <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" defaultValue={val("phone")} error={err("phone")} optional />
          <TextField name="subject" label="Subject" placeholder="How can we help?" defaultValue={val("subject")} error={err("subject")} wide />
          <TextAreaField name="message" label="Message" rows={5} placeholder="Write your message…" defaultValue={val("message")} error={err("message")} />
        </div>
      )}
    </FormShell>
  );
}
