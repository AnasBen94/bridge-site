import LegalView from "@/components/legal-view";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Mentions légales · Bridge Agency",
  description: "Mentions légales, données personnelles et cookies du site bridge-agency.eu.",
  path: "/mentions-legales",
});

export default function Page() {
  return <LegalView />;
}
