/* Un visuel posé dans un cadre en verre dépoli, sur le fond en vagues animées. */

import WaveBackdrop from "@/components/wave-backdrop";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export default function GlassStage({
  children,
  className,
  trayClassName,
}: {
  children: ReactNode;
  className?: string;
  trayClassName?: string;
}) {
  return (
    <div className={cn("relative isolate", className)}>
      <WaveBackdrop className="-inset-3 -z-10 rounded-[30px] sm:-inset-7 sm:rounded-[42px]" />
      <div className={cn("glass relative rounded-[22px] p-2.5 sm:rounded-[30px] sm:p-4", trayClassName)}>
        {children}
      </div>
    </div>
  );
}
