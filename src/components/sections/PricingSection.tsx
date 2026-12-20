"use client";

import { useState } from "react";
import { Check, MessageCircle, Sparkles, Users } from "lucide-react";
import {
  PRICING_PLANS,
  type AccountCount,
  type PricingPlan,
} from "@/data/providers";
import { siteConfig } from "@/config/site";
import { Container, Section } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

const ACCOUNT_OPTIONS: AccountCount[] = [1, 2, 3, 4];
const PAYMENT_METHODS = ["PayPal", "Kreditkarte", "MoneyGram", "Andere"] as const;
type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export function PricingSection() {
  const [accounts, setAccounts] = useState<AccountCount>(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [orderType, setOrderType] = useState<"plan" | "trial">("plan");
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan>(PRICING_PLANS[2]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("PayPal");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const openPlanModal = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setOrderType("plan");
    setModalOpen(true);
  };

  const openTrialModal = () => {
    setOrderType("trial");
    setModalOpen(true);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rawNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "") || "212625218443";
    const price = selectedPlan.prices[accounts].toFixed(2);
    const lines = [
      `Hallo ${siteConfig.brandName},`,
      orderType === "trial"
        ? `Anfrage: Kostenloser Test (${accounts} ${accounts === 1 ? "Account" : "Accounts"})`
        : `Bestellung: ${selectedPlan.name} · ${accounts} ${accounts === 1 ? "Account" : "Accounts"} ($${price})`,
      ...(orderType === "plan" ? [`Zahlung: ${paymentMethod}`] : []),
      ...(name.trim() ? [`Name: ${name.trim()}`] : []),
      ...(phone.trim() ? [`Telefon: ${phone.trim()}`] : []),
      ...(email.trim() ? [`E-Mail: ${email.trim()}`] : []),
    ];

    const url = `https://wa.me/${rawNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setModalOpen(false);
  };

  const activePrice = selectedPlan.prices[accounts].toFixed(2);

  return (
    <>
      <Section id="preise" tinted className="scroll-mt-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="accent" className="mb-3">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Flexible Pakete &amp; Multi-Account-Preise</span>
          </Badge>
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            Klare Preise für 1 bis 4 Accounts
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--fg-secondary)]">
            Wählen Sie einfach die gewünschte Anzahl an Accounts und Laufzeit —
            oder testen Sie vorab unverbindlich per WhatsApp.
          </p>

          {/* Account Count Selector */}
          <div className="mt-7 flex flex-col items-center gap-3">
            <div
              className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1.5"
              role="group"
              aria-label="Anzahl der Accounts auswählen"
            >
              {ACCOUNT_OPTIONS.map((count) => {
                const active = accounts === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setAccounts(count)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] shadow-[var(--shadow-glow)]"
                        : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                    }`}
                  >
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {count} {count === 1 ? "Account" : "Accounts"}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={openTrialModal}
              className="text-xs sm:text-sm font-semibold text-[var(--accent-primary)] underline underline-offset-4 hover:opacity-80 cursor-pointer"
            >
              Lieber erst testen? Kostenlosen Testzugang anfragen →
            </button>
          </div>
        </div>

        {/* 3 Pricing Plan Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const total = plan.prices[accounts];
            const perMonth = (total / plan.months).toFixed(2);
            return (
              <Card
                key={plan.id}
                elevated={plan.highlighted}
                className={`relative flex flex-col justify-between p-6 sm:p-7 ${
                  plan.highlighted
                    ? "border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]/40"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-[var(--fg-primary)]">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <Badge variant={plan.highlighted ? "accent" : "default"}>
                        {plan.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[var(--fg-secondary)]">
                    {plan.subtitle}
                  </p>

                  <div className="mt-5 border-y border-[var(--border-subtle)] py-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold tracking-tight text-[var(--fg-primary)]">
                        ${total.toFixed(2)}
                      </span>
                      <span className="text-xs font-medium text-[var(--fg-muted)]">
                        / {plan.months} Monate
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--fg-secondary)]">
                      <strong className="text-[var(--accent-primary)]">
                        ${perMonth} / Monat
                      </strong>{" "}
                      · {accounts} {accounts === 1 ? "Account" : "Accounts"}
                    </p>
                  </div>

                  {/* Quick All-Account Price Overview */}
                  <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 text-[11px]">
                    {ACCOUNT_OPTIONS.map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setAccounts(cnt)}
                        className={`flex items-center justify-between rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                          accounts === cnt
                            ? "bg-[var(--accent-primary-soft)] font-bold text-[var(--fg-primary)]"
                            : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                        }`}
                      >
                        <span>{cnt} Acc.</span>
                        <span>${plan.prices[cnt].toFixed(2)}</span>
                      </button>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[var(--fg-secondary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 space-y-2.5">
                  <Button
                    type="button"
                    variant={plan.highlighted ? "primary" : "secondary"}
                    size="lg"
                    className="w-full"
                    onClick={() => openPlanModal(plan)}
                  >
                    <span>Paket auswählen</span>
                  </Button>
                  <p className="text-center text-[11px] text-[var(--fg-muted)]">
                    Direkte Abwicklung per WhatsApp · PayPal, Karte &amp; mehr
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
      </Section>

      {/* Clean, Simple, Pro Order Modal (Portaled to document.body — zero jump/clip) */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={orderType === "trial" ? "Kostenlosen Test anfragen" : "Paket anfragen"}
        description="Schnell & unkompliziert direkt per WhatsApp."
      >
        <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
          {/* Mode Switch: Plan vs Free Trial */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1">
            <button
              type="button"
              onClick={() => setOrderType("plan")}
              className={`rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                orderType === "plan"
                  ? "bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                  : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              }`}
            >
              Paket buchen
            </button>
            <button
              type="button"
              onClick={() => setOrderType("trial")}
              className={`rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                orderType === "trial"
                  ? "bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                  : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              }`}
            >
              Kostenloser Test
            </button>
          </div>

          {/* Compact Selected Summary Pill */}
          <div className="flex items-center justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--accent-primary-soft)] px-3.5 py-2.5 text-xs">
            <span className="font-semibold text-[var(--fg-primary)]">
              {orderType === "trial"
                ? `Testzugang · ${accounts} ${accounts === 1 ? "Account" : "Accounts"}`
                : `${selectedPlan.name} · ${accounts} ${accounts === 1 ? "Account" : "Accounts"}`}
            </span>
            <span className="text-sm font-extrabold text-[var(--accent-primary)]">
              {orderType === "trial" ? "Gratis" : `$${activePrice}`}
            </span>
          </div>

          {/* Compact Payment Selector (only for Paid Plans) */}
          {orderType === "plan" && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                Zahlungsmethode
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    aria-pressed={paymentMethod === method}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      paymentMethod === method
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--fg-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Optional Minimal Fields */}
          <div className="space-y-2">
            <p className="text-[11px] text-[var(--fg-muted)]">
              Kontaktdaten (alle Felder optional):
            </p>
            <input
              type="text"
              placeholder="Name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs sm:text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="tel"
                placeholder="Telefon (optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs sm:text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              <input
                type="email"
                placeholder="E-Mail (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs sm:text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Per WhatsApp senden</span>
          </Button>
        </form>
      </Modal>
    </>
  );
}
