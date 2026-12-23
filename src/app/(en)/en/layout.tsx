import RootShell from "@/components/root-shell";
import { siteConfig } from "@/lib/config";
import { EN_KEYWORDS } from "@/lib/en";
import { getI18n } from "@/lib/i18n-server";
import { constructMetadata } from "@/lib/utils";

const { t } = getI18n("en");

export const metadata = constructMetadata({
  title: t(siteConfig.title),
  description: t(siteConfig.description),
  lang: "en",
  keywords: EN_KEYWORDS["/"],
});
export { viewport } from "@/lib/viewport";

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>;
}
