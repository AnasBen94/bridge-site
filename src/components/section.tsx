import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: React.ReactNode;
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
  return (
    <section id={id}>
      <div className={className}>
        <div
          className={cn(
            "relative container mx-auto max-w-7xl px-5 py-20 md:py-24",
            innerClassName
          )}
        >
          {(title || subtitle || description) && (
            <div className="mx-auto space-y-4 pb-6 text-center">
              {title && (
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                  {title}
                </p>
              )}
              {subtitle && (
                <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                  {subtitle}
                </h2>
              )}
              {description && (
                <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-8 text-neutral-600">
                  {description}
                </p>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
