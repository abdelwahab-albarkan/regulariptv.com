"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
  consent: boolean;
  website: string; // Honeypot field
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  topic: "geraete",
  message: "",
  consent: false,
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMessage("Bitte füllen Sie alle Pflichtfelder aus.");
      return;
    }
    if (!form.consent) {
      setErrorMessage("Bitte bestätigen Sie den Datenschutzhinweis.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(
          data.error || "Ihre Anfrage konnte nicht verarbeitet werden. Bitte versuchen Sie es erneut.",
        );
        return;
      }

      setStatus("success");
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setErrorMessage("Netzwerkfehler beim Senden. Bitte versuchen Sie es später erneut.");
    }
  };

  if (status === "success") {
    return (
      <Card className="text-center py-10">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-[var(--fg-primary)]">
          Anfrage erfolgreich übermittelt
        </h3>
        <p className="mt-2 text-sm text-[var(--fg-secondary)] max-w-md mx-auto">
          Vielen Dank für Ihre Nachricht. Unser Redaktionsteam meldet sich so bald wie
          möglich bei Ihnen.
        </p>
        <div className="mt-6">
          <Button variant="secondary" size="sm" onClick={() => setStatus("idle")}>
            Weitere Nachricht senden
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Name"
            name="name"
            required
            placeholder="Ihr Vor- und Nachname"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="E-Mail-Adresse"
            name="email"
            type="email"
            required
            placeholder="name@beispiel.de"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <Select
          label="Themenbereich"
          name="topic"
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          options={[
            { value: "geraete", label: "Gerätekompatibilität & Einrichtung" },
            { value: "vergleich", label: "Frage zum Anbietervergleich" },
            { value: "redaktion", label: "Redaktioneller Hinweis / Korrektur" },
            { value: "allgemein", label: "Allgemeine Anfrage" },
          ]}
        />

        <Textarea
          label="Ihre Nachricht"
          name="message"
          required
          placeholder="Beschreiben Sie kurz Ihr Anliegen (z. B. verwendetes TV-Modell oder allgemeine Frage)..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <label className="flex items-start gap-3 text-xs text-[var(--fg-secondary)] cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--accent-primary)]"
          />
          <span>
            Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung der Anfrage
            gemäß der Datenschutzerklärung verarbeitet werden.
          </span>
        </label>

        {errorMessage && (
          <p role="alert" className="text-xs font-medium text-red-400">
            {errorMessage}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{status === "submitting" ? "Wird gesendet..." : "Nachricht senden"}</span>
        </Button>
      </form>
    </Card>
  );
}
