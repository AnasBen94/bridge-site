"use client";

import { useI18n } from "@/components/lang";
import { GIcon } from "@/components/brand";
import BlurFade from "@/components/magicui/blur-fade";
import { Rise } from "@/components/motion-bits";
import Section, { Eyebrow, G } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Linkedin, Mail, Phone } from "lucide-react";
import { FormEvent, useRef, useState } from "react";

/* Même texte que FORM_NOTICES dans src/server/contact.js : il sert de preuve de ce qui a été accepté. */
const FORM_NOTICE = "Vos coordonnées ne servent qu’à vous répondre.";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = { text: string; tone: "" | "ok" | "err" };

const fieldClass =
  "h-12 rounded-xl border-white/90 bg-white/60 px-4 text-base shadow-[inset_0_1px_2px_rgba(15,23,42,0.06),0_0_0_1px_rgba(15,23,42,0.07)] backdrop-blur-md focus-visible:border-neutral-900 focus-visible:ring-neutral-900/10";

export default function Contact() {
  const { t, lang } = useI18n();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ text: "", tone: "" });
  const [sending, setSending] = useState(false);
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = form.elements as unknown as Record<string, HTMLInputElement>;
    const bad: Record<string, boolean> = {};
    let first: HTMLElement | null = null;
    (["name", "email", "need"] as const).forEach((n) => {
      const v = (f[n].value || "").trim();
      const isBad = !v || (n === "email" && !EMAIL_RE.test(v));
      bad[n] = isBad;
      if (isBad && !first) first = f[n];
    });
    setInvalid(bad);
    if (first) {
      (first as HTMLElement).focus();
      setStatus({ text: t("Vérifiez les champs en rouge."), tone: "err" });
      return;
    }

    const data = {
      name: f.name.value.trim(),
      email: f.email.value.trim(),
      need: f.need.value,
      message: f.message.value.trim(),
      website: f.website.value,
      lang,
    };
    setSending(true);
    setStatus({ text: t("Envoi en cours…"), tone: "" });

    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = setTimeout(() => ctrl?.abort(), 15000);

    const mailto = () => {
      const body =
        t("Prénom :") + " " + data.name + "\n" + t("E-mail :") + " " + data.email + "\n" + t("Besoin :") + " " + t(data.need) + (data.message ? "\n\n" + data.message : "");
      window.location.href =
        "mailto:" +
        siteConfig.links.email +
        "?subject=" +
        encodeURIComponent(t("Demande depuis le site :") + " " + t(data.need)) +
        "&body=" +
        encodeURIComponent(body);
      setStatus({ text: t("Votre messagerie s’ouvre pour envoyer le message."), tone: "ok" });
    };

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: ctrl?.signal,
    })
      .then((r) => {
        if (r.ok) {
          form.reset();
          setStatus({ text: t("Merci, votre message est bien parti. Anas vous répond rapidement."), tone: "ok" });
        } else if (r.status === 501) {
          mailto();
        } else if (r.status === 429) {
          setStatus({ text: t("Trop d’envois en peu de temps. Réessayez dans une minute."), tone: "err" });
        } else {
          setStatus({ text: t("L’envoi n’a pas abouti. Écrivez-nous à") + " " + siteConfig.links.email + ".", tone: "err" });
        }
      })
      .catch(() => mailto())
      .finally(() => {
        clearTimeout(timer);
        setSending(false);
      });
  }

  const clear = (name: string) => invalid[name] && setInvalid((s) => ({ ...s, [name]: false }));

  return (
    <Section id="contact" innerClassName="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow>{t("Contact")}</Eyebrow>
          <Rise
            lines={[t("Parlons de"), <G key="g">{t("votre activité")}</G>]}
            className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          />
          <div className="mt-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full bg-neutral-900 text-base font-semibold text-white"
            >
              A
            </span>
            <p className="text-lg font-semibold">Anas</p>
          </div>
          <p className="mt-4 max-w-md text-lg leading-8 text-neutral-600">
            {t("Décrivez-nous ce qui vous prend le plus de temps. Anas vous répond personnellement.")}
          </p>
          <ul className="mt-10 space-y-5 text-lg">
            <li>
              <a href={`mailto:${siteConfig.links.email}`} className="group inline-flex items-center gap-4">
                <GIcon icon={Mail} className="size-6" />
                <span className="underline-offset-4 group-hover:underline">{siteConfig.links.email}</span>
              </a>
            </li>
            <li>
              <a href={siteConfig.links.phoneHref} className="group inline-flex items-center gap-4">
                <GIcon icon={Phone} className="size-6" />
                <span className="underline-offset-4 group-hover:underline">{t(siteConfig.links.phone)}</span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-4"
              >
                <GIcon icon={Linkedin} className="size-6" />
                <span className="underline-offset-4 group-hover:underline">LinkedIn</span>
              </a>
            </li>
          </ul>
        </div>

        <BlurFade inView>
          <div className="lg rounded-3xl p-6 sm:p-8">
            <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5">
              <div className="grid gap-2">
                <Label htmlFor="ct-name">{t("Prénom")}</Label>
                <Input
                  id="ct-name"
                  name="name"
                  autoComplete="given-name"
                  maxLength={60}
                  required
                  aria-invalid={invalid.name || undefined}
                  onInput={() => clear("name")}
                  className={fieldClass}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ct-email">{t("E-mail")}</Label>
                <Input
                  id="ct-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={120}
                  required
                  aria-invalid={invalid.email || undefined}
                  onInput={() => clear("email")}
                  className={fieldClass}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ct-need">{t("Votre besoin")}</Label>
                <select
                  id="ct-need"
                  name="need"
                  required
                  defaultValue=""
                  aria-invalid={invalid.need || undefined}
                  onChange={() => clear("need")}
                  className={cn(
                    fieldClass,
                    "w-full border outline-none transition-[color,box-shadow] focus-visible:ring-[3px] aria-invalid:border-destructive"
                  )}
                >
                  <option value="" disabled>
                    {t("Choisissez une option")}
                  </option>
                  {/* La valeur envoyée reste en français : le CRM reçoit les mêmes choix dans les deux langues. */}
                  {siteConfig.contactNeeds.map((n) => (
                    <option key={n} value={n}>
                      {t(n)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ct-message">
                  {t("Message")} <span className="font-normal text-neutral-500">{t("(facultatif)")}</span>
                </Label>
                <textarea
                  id="ct-message"
                  name="message"
                  rows={4}
                  maxLength={1500}
                  className="min-h-28 w-full rounded-xl border border-white/90 bg-white/60 px-4 py-3 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06),0_0_0_1px_rgba(15,23,42,0.07)] backdrop-blur-md text-base outline-none transition-[color,box-shadow] focus-visible:border-neutral-900 focus-visible:ring-[3px] focus-visible:ring-neutral-900/10"
                />
              </div>
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="ct-website">{t("Ne pas remplir")}</label>
                <input id="ct-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <button
                type="submit"
                disabled={sending}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "btn-brand h-12 w-full rounded-full text-base font-medium"
                )}
              >
                {t("Envoyer le message")}
              </button>
              <p
                role="status"
                aria-live="polite"
                className={cn(
                  "min-h-5 text-sm",
                  status.tone === "err" ? "text-destructive" : status.tone === "ok" ? "text-neutral-900" : "text-neutral-500"
                )}
              >
                {status.text}
              </p>
              <p className="-mt-3 text-xs text-neutral-500">{t(FORM_NOTICE)}</p>
            </form>
          </div>
        </BlurFade>
      </div>
    </Section>
  );
}
