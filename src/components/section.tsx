import { Rise } from "@/components/motion-bits";
import { cn } from "@/lib/utils";

/* Sur-titre de section, comme la version précédente : point en dégradé + libellé (Poppins). */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("inline-flex items-center gap-2.5 text-sm font-semibold text-neutral-500", className)}>
      <span
        aria-hidden="true"
        className="inline-block size-2 shrink-0 rounded-full bg-brand shadow-[0_0_0_4px_rgba(4,203,252,0.14)]"
      />
      {children}
    </p>
  );
}

/* Partie d’un titre en dégradé (deuxième ligne). */
export function G({ children }: { children: React.ReactNode }) {
  return <span className="text-brand">{children}</span>;
}

interface SectionProps {
  id?: string;
  title?: string;
  /** Une ligne par élément : chaque ligne monte à son tour. */
  subtitle?: React.ReactNode | React.ReactNode[];
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export default function Section({
  id,
  title,
  subtitle,
  description,
  children,
  className,
  innerClassName,
}: SectionProps) {
  const lines = subtitle == null ? [] : Array.isArray(subtitle) ? subtitle : [subtitle];
  return (
    <section id={id}>
      <div className={className}>
        <div className={cn("relative container mx-auto max-w-7xl px-5 py-16 md:py-20", innerClassName)}>
          {(title || lines.length > 0 || description) && (
            <div className="mx-auto flex flex-col items-center space-y-4 pb-6 text-center">
              {title && <Eyebrow>{title}</Eyebrow>}
              {lines.length > 0 && (
                <Rise
                  lines={lines}
                  className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
                />
              )}
              {description && (
                <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-8 text-neutral-600">{description}</p>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
