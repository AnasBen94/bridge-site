import RootShell from "@/components/root-shell";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({});
export { viewport } from "@/lib/viewport";

export default function FrenchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="fr">{children}</RootShell>;
}
