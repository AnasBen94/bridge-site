"use client";

/* Milo — assistant IA du site Bridge (uniquement l’assistant du site).
   Contrat serveur inchangé : POST /api/chat { messages: [{ role, content, sig? }], lang }
   → { reply, sig, suggestAudit, suggestions }. Aucune clé côté client,
   aucune conversation conservée dans le navigateur. */

import { MiloFace } from "@/components/brand";
import { AUDIT_URL } from "@/lib/config";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";
import { CalendarDays, SendHorizontal, X } from "lucide-react";
import {
  FormEvent,
  KeyboardEvent,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

const API = "/api/chat";
const MAX = 1000;
const TIMEOUT = 25000;
const GREETING =
  "Bonjour, je suis Milo, l’assistant IA de Bridge. Dites-moi ce qui vous prend du temps chaque semaine : je vous dirai ce qui peut s’automatiser.";
const SHORTCUTS = ["Que puis-je automatiser ?", "Comment fonctionne Bridge ?", "Combien coûte un projet ?"];
const ERRORS: Record<string, string> = {
  "429": "Vous avez envoyé beaucoup de messages en peu de temps. Réessayez dans une minute.",
  "413": "Ce message ou cette conversation est trop long. Raccourcissez-le, ou réservez l’audit pour en parler de vive voix.",
  timeout: "La réponse prend trop de temps. Vérifiez votre connexion puis réessayez.",
  offline: "Vous semblez hors connexion. Réessayez une fois la connexion rétablie.",
  other: "Je n’arrive pas à répondre pour le moment. Réessayez dans un instant, ou réservez directement l’audit gratuit.",
};
const OPEN_EVENT = "milo:open";

/* Regard de Milo : décalage x, y (unités du dessin 100 × 100), inclinaison en degrés, échelle. */
type Eyes = [number, number, number, number];
const CENTER: Eyes = [0, 0, 0, 1];

type HistoryEntry = { role: "user" | "assistant"; content: string; sig?: string };
type Bubble = {
  id: number;
  role: "user" | "bot";
  text: string;
  audit?: boolean;
  error?: { kind: string; retryText: string; userId: number };
};

declare global {
  interface Window {
    Milo?: { open: () => void; close: () => void; ask: (text: string) => void };
  }
}

/* Bouton qui ouvre Milo depuis n’importe quelle section. */
export function OpenMiloButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT))}
      className={cn("font-medium underline underline-offset-4", className)}
    >
      {children}
    </button>
  );
}

function Linkified({ text }: { text: string }) {
  const parts = String(text).split(/(https?:\/\/[^\s]+)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part ? <span key={i}>{part}</span> : null;
        let safe = false;
        try {
          safe = new URL(part).protocol === "https:";
        } catch {
          safe = false;
        }
        return safe ? (
          <a key={i} href={part} target="_blank" rel="noopener" className="underline underline-offset-2">
            {part}
          </a>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
}

function AuditLink({ label, className }: { label: string; className?: string }) {
  return (
    <a
      href={AUDIT_URL}
      target="_blank"
      rel="noopener"
      className={cn(
        "btn-brand inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold",
        className
      )}
    >
      <CalendarDays className="size-3.5" aria-hidden="true" />
      {label}
    </a>
  );
}

export default function Milo() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // panneau présent dans le DOM (pour l’animation de sortie)
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [chips, setChips] = useState<{ list: string[]; audit: boolean }>({ list: [], audit: false });
  const [busy, setBusy] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [nudge, setNudge] = useState(false);
  const [blink, setBlink] = useState(false);
  const [eyes, setEyes] = useState<Eyes>(CENTER);

  const history = useRef<HistoryEntry[]>([]);
  const started = useRef(false);
  const nextId = useRef(1);
  const busyRef = useRef(false);
  const openRef = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launchRef = useRef<HTMLButtonElement>(null);

  const id = () => nextId.current++;

  /* ---------- Clignement ---------- */
  const doBlink = useCallback(() => {
    if (reduce) return;
    setBlink(false);
    requestAnimationFrame(() => setBlink(true));
    setTimeout(() => setBlink(false), 400);
  }, [reduce]);

  /* ---------- Défilement du fil ---------- */
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [bubbles, typing, chips]);

  /* ---------- Envoi ---------- */
  const send = useCallback((raw: string, replaceIds: number[] = []) => {
    const text = String(raw || "").trim();
    if (busyRef.current || !text) return;
    busyRef.current = true;
    setBusy(true);
    setChips({ list: [], audit: false });
    const userId = id();
    setBubbles((b) => [...b.filter((x) => !replaceIds.includes(x.id)), { id: userId, role: "user", text }]);
    history.current.push({ role: "user", content: text });
    setInput("");
    setTyping(true);

    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = setTimeout(() => ctrl?.abort(), TIMEOUT);

    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.current.slice(-11), lang: "fr" }),
      signal: ctrl?.signal,
    })
      .then((r) => {
        if (!r.ok) {
          const e = new Error("http") as Error & { status?: number };
          e.status = r.status;
          throw e;
        }
        return r.json();
      })
      .then((data) => {
        const reply = String((data && (data.reply || data.output || data.text)) || "").trim();
        if (!reply) throw new Error("empty");
        setTyping(false);
        setBubbles((b) => [...b, { id: id(), role: "bot", text: reply, audit: Boolean(data.suggestAudit) }]);
        const entry: HistoryEntry = { role: "assistant", content: reply };
        if (data.sig) entry.sig = data.sig;
        history.current.push(entry);
        setChips({
          list: Array.isArray(data.suggestions) ? data.suggestions.slice(0, 3) : [],
          audit: !data.suggestAudit,
        });
      })
      .catch((err: Error & { status?: number }) => {
        setTyping(false);
        history.current.pop();
        const kind = !navigator.onLine
          ? "offline"
          : err && err.name === "AbortError"
            ? "timeout"
            : err && (err.status === 429 || err.status === 413)
              ? String(err.status)
              : "other";
        setBubbles((b) => [
          ...b,
          { id: id(), role: "bot", text: ERRORS[kind] || ERRORS.other, error: { kind, retryText: text, userId } },
        ]);
      })
      .finally(() => {
        clearTimeout(timer);
        busyRef.current = false;
        setBusy(false);
        if (openRef.current) inputRef.current?.focus({ preventScroll: true });
      });
  }, []);

  /* ---------- Ouverture et fermeture ---------- */
  const start = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setBubbles([{ id: id(), role: "bot", text: GREETING }]);
    setChips({ list: SHORTCUTS, audit: true });
  }, []);

  const hideNudge = useCallback(() => {
    setNudge(false);
    try {
      sessionStorage.setItem("milo-nudge", "1");
    } catch {
      /* stockage indisponible */
    }
  }, []);

  const openPanel = useCallback(
    (focus = true) => {
      start();
      hideNudge();
      setMounted(true);
      openRef.current = true;
      requestAnimationFrame(() => setOpen(true));
      if (focus) setTimeout(() => inputRef.current?.focus({ preventScroll: true }), reduce ? 0 : 220);
    },
    [start, hideNudge, reduce]
  );

  const closePanel = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    setTimeout(() => {
      if (!openRef.current) setMounted(false);
    }, reduce ? 0 : 260);
    launchRef.current?.focus({ preventScroll: true });
  }, [reduce]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && openRef.current) closePanel();
    };
    const onOpen = () => openPanel();
    document.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    window.Milo = {
      open: () => openPanel(),
      close: closePanel,
      ask: (text: string) => {
        openPanel(false);
        send(text);
      },
    };
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, [openPanel, closePanel, send]);

  /* Sur mobile, le panneau occupe l’écran : on bloque le défilement de la page. */
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.classList.add("milo-open");
    else root.classList.remove("milo-open");
  }, [open]);

  /* ---------- Arrivée du lanceur, regard, bulle d’accueil ---------- */
  useEffect(() => {
    const t = setTimeout(() => setReady(true), reduce ? 0 : 1800);
    return () => clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    if (!ready) return;
    const first = setTimeout(doBlink, 600);
    if (reduce) return () => clearTimeout(first);

    // Milo regarde partout : ses yeux filent vers les bords de son corps (haut, bas, côtés),
    // en penchant un peu, et suivent la souris quand elle bouge. Au repos pendant la conversation.
    const spots: Eyes[] = [
      [-15, -11, -8, 0.94], // en haut à gauche
      [14, -10, 10, 0.94], // en haut à droite
      [-16, 2, -4, 0.95], // tout à gauche
      [16, 3, 4, 0.95], // tout à droite
      [0, 15, 0, 0.94], // en bas
      [-11, 13, -6, 0.94], // en bas à gauche
      [11, 13, 6, 0.94], // en bas à droite
      [0, -13, 0, 0.95], // en haut
      [6, -4, 14, 1], // tête penchée
      [-6, -3, -14, 1], // tête penchée de l’autre côté
    ];
    let lastSpot = -1;
    let lastPointer = 0;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || openRef.current) return;
      lastPointer = Date.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = launchRef.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const f = Math.min(1, dist / 380);
        setEyes([(dx / dist) * 16 * f, (dy / dist) * 14 * f, Math.max(-10, Math.min(10, dx / 50)), 1 - 0.06 * f]);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const wait = 800 + Math.random() * 1300;
      const idle = !openRef.current && !document.hidden && Date.now() - lastPointer > 2000;
      if (openRef.current) setEyes(CENTER);
      else if (idle) {
        const r = Math.random();
        if (r < 0.15) {
          setEyes(CENTER);
          doBlink();
        } else {
          let i = Math.floor(Math.random() * spots.length);
          if (i === lastSpot) i = (i + 1) % spots.length;
          lastSpot = i;
          setEyes(spots[i]);
          if (Math.random() < 0.25) setTimeout(doBlink, 380);
          // de temps en temps, un deuxième coup d’œil rapide ailleurs
          if (Math.random() < 0.3) {
            setTimeout(() => {
              if (openRef.current || Date.now() - lastPointer < 2000) return;
              const j = (i + 3 + Math.floor(Math.random() * 4)) % spots.length;
              lastSpot = j;
              setEyes(spots[j]);
            }, 420);
          }
        }
      }
      timer = setTimeout(step, wait);
    };
    timer = setTimeout(step, 1200);
    return () => {
      clearTimeout(first);
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [ready, reduce, doBlink]);

  useEffect(() => {
    if (!ready) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("milo-nudge") === "1";
    } catch {
      seen = false;
    }
    if (seen || window.innerWidth < 720) return;
    let shown = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const hero = document.getElementById("hero");
    const check = () => {
      if (shown || window.scrollY < (hero ? hero.offsetHeight * 0.8 : 700)) return;
      shown = true;
      window.removeEventListener("scroll", check);
      timers.push(
        setTimeout(() => {
          if (openRef.current) return;
          setNudge(true);
          doBlink();
          timers.push(setTimeout(hideNudge, 8000));
        }, 1000)
      );
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.removeEventListener("scroll", check);
      timers.forEach(clearTimeout);
    };
  }, [ready, doBlink, hideNudge]);

  /* ---------- Saisie ---------- */
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 132) + "px";
  }, [input, mounted]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  };

  const eyesStyle = { transform: `translate(${eyes[0]}px, ${eyes[1]}px) rotate(${eyes[2]}deg) scale(${eyes[3]})` };

  return (
    <div
      id="milo"
      className="fixed bottom-[max(20px,env(safe-area-inset-bottom))] right-[max(20px,env(safe-area-inset-right))] z-[90] max-[719px]:bottom-3.5 max-[719px]:right-3.5"
    >
      {mounted && (
        <section
          id="milo-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="milo-title"
          className={cn(
            "flex flex-col overflow-hidden bg-white transition-[opacity,transform] duration-300 ease-out",
            "fixed inset-0 h-[100dvh] max-h-[100dvh] w-full pb-[env(safe-area-inset-bottom)]",
            "min-[720px]:absolute min-[720px]:inset-auto min-[720px]:bottom-[76px] min-[720px]:right-0 min-[720px]:h-[min(620px,calc(100dvh-120px))] min-[720px]:w-[min(400px,calc(100vw-32px))] min-[720px]:origin-bottom-right min-[720px]:rounded-[22px] min-[720px]:border min-[720px]:border-neutral-200 min-[720px]:shadow-[0_30px_80px_-24px_rgba(10,10,10,0.35)]",
            open ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-[0.97] opacity-0"
          )}
        >
          <header className="flex items-center gap-3 border-b border-neutral-100 px-4 py-3.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-neutral-200 bg-neutral-50">
              <MiloFace className="size-7" />
            </span>
            <div>
              <p id="milo-title" className="font-semibold leading-tight">
                Milo
              </p>
              <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                <i className="inline-block size-[7px] rounded-full bg-brand" />
                Assistant IA de Bridge
              </p>
            </div>
            <button
              type="button"
              onClick={closePanel}
              aria-label="Fermer la conversation"
              className="ml-auto grid size-9 place-items-center rounded-lg border border-neutral-200 text-neutral-500 transition-colors hover:text-neutral-900"
            >
              <X className="size-4" />
            </button>
          </header>

          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-neutral-50/60 px-3.5 pb-2 pt-4"
          >
            {bubbles.map((b) => (
              <div key={b.id} className={cn("flex items-end gap-2", b.role === "user" && "justify-end")}>
                {b.role === "bot" && <MiloFace className="mb-0.5 size-6 shrink-0" />}
                <div
                  className={cn(
                    "max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[15px] leading-relaxed",
                    b.role === "user"
                      ? "rounded-br-md bg-neutral-900 text-white"
                      : "rounded-bl-md border border-neutral-200 bg-white text-neutral-900",
                    b.error && "border-red-200"
                  )}
                >
                  <Linkified text={b.text} />
                  {b.audit && (
                    <div className="mt-2.5">
                      <AuditLink label="Réserver l’audit gratuit" />
                    </div>
                  )}
                  {b.error && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {b.error.kind !== "413" && (
                        <button
                          type="button"
                          onClick={() => send(b.error!.retryText, [b.id, b.error!.userId])}
                          className="rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium hover:border-neutral-900"
                        >
                          Réessayer
                        </button>
                      )}
                      <AuditLink label="Réserver l’audit gratuit" />
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex items-end gap-2">
                <MiloFace className="mb-0.5 size-6 shrink-0" />
                <div
                  aria-label="Milo écrit"
                  className="flex gap-1 rounded-2xl rounded-bl-md border border-neutral-200 bg-white px-3.5 py-3.5"
                >
                  {[0, 1, 2].map((i) => (
                    <i
                      key={i}
                      className="inline-block size-1.5 rounded-full bg-neutral-500"
                      style={{ animation: `typing-dot 1.2s ${i * 0.15}s infinite` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {(chips.list.length > 0 || chips.audit) && (
            <div aria-label="Raccourcis" className="flex flex-wrap gap-1.5 bg-neutral-50/60 px-3.5 pb-2.5 pt-1">
              {chips.list.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => send(c)}
                  className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[13px] transition-colors hover:border-neutral-900"
                >
                  {c}
                </button>
              ))}
              {chips.audit && <AuditLink label="Réserver un audit" />}
            </div>
          )}

          <form onSubmit={onSubmit} noValidate className="flex items-end gap-2 border-t border-neutral-100 px-3 py-2.5">
            <label className="sr-only" htmlFor="milo-in">
              Votre message à Milo
            </label>
            <textarea
              id="milo-in"
              ref={inputRef}
              rows={1}
              maxLength={MAX}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Posez votre question…"
              autoComplete="off"
              className="max-h-[132px] min-h-11 flex-1 resize-none rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-base leading-snug outline-none transition-[border-color,box-shadow] focus:border-neutral-900 focus:ring-[3px] focus:ring-neutral-900/10 min-[720px]:text-[15px]"
            />
            <button
              type="submit"
              aria-label="Envoyer"
              disabled={busy || !input.trim()}
              className="btn-brand grid size-11 shrink-0 place-items-center rounded-xl disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
            >
              <SendHorizontal className="size-[18px]" />
            </button>
          </form>
          <p className="flex justify-between gap-2.5 px-3.5 pb-2.5 text-[11px] text-neutral-500">
            <span>Milo est une IA et peut se tromper. Ne partagez pas de données sensibles.</span>
            <span aria-live="polite" className="whitespace-nowrap tabular-nums">
              {input.length > MAX - 200 ? `${input.length} / ${MAX}` : ""}
            </span>
          </p>
        </section>
      )}

      {nudge && !open && (
        <div
          role="status"
          className="absolute bottom-[76px] right-0 flex w-max max-w-[280px] items-center gap-1.5 rounded-[14px_14px_6px_14px] border border-neutral-200 bg-white py-2.5 pl-3.5 pr-2 shadow-[0_18px_40px_-20px_rgba(10,10,10,0.35)] animate-in fade-in slide-in-from-bottom-2 duration-300"
        >
          <button type="button" onClick={() => openPanel()} className="text-left text-sm text-neutral-600">
            Une question&nbsp;? <b className="whitespace-nowrap font-medium text-neutral-900">Demandez à Milo.</b>
          </button>
          <button
            type="button"
            aria-label="Masquer"
            onClick={hideNudge}
            className="grid size-6 place-items-center rounded-md text-neutral-500 hover:text-neutral-900"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      <button
        ref={launchRef}
        type="button"
        aria-expanded={open}
        aria-controls="milo-panel"
        aria-label={open ? "Fermer la conversation avec Milo" : "Ouvrir la conversation avec Milo"}
        onClick={() => (open ? closePanel() : openPanel())}
        onMouseEnter={doBlink}
        className={cn(
          "group relative grid size-[60px] place-items-center border bg-white shadow-[0_14px_34px_-12px_rgba(4,40,60,0.35)] transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-0.5 max-[719px]:size-14",
          open
            ? "rounded-full border-neutral-200 max-[719px]:pointer-events-none max-[719px]:opacity-0"
            : "rounded-[20px] border-[rgba(4,203,252,0.35)] hover:border-[#04cbfc]",
          ready ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-[0.6] opacity-0"
        )}
      >
        <span
          className={cn(
            "transition-all duration-300",
            open ? "scale-50 opacity-0" : "scale-100 opacity-100",
            blink && "milo-blink"
          )}
        >
          <MiloFace
            className="size-10 [filter:drop-shadow(0_6px_12px_rgba(4,203,252,0.35))] motion-safe:group-hover:animate-[milo-hop_0.6s_cubic-bezier(.34,1.56,.64,1)]"
            eyesStyle={eyesStyle}
          />
        </span>
        <X
          aria-hidden="true"
          className={cn(
            "absolute size-5 text-neutral-900 transition-all duration-300",
            open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
          )}
        />
      </button>
    </div>
  );
}
