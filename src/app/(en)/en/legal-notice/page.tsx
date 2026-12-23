import LegalView from "@/components/legal-view";
import { constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Legal Notice · Bridge Agency",
  description: "Legal notice, personal data and cookies for bridge-agency.eu.",
  path: "/mentions-legales",
  lang: "en",
});

export default function Page() {
  return <LegalView lang="en" />;
}
