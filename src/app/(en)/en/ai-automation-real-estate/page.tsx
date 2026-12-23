import DetailPageView from "@/components/detail-page";
import { EN_KEYWORDS } from "@/lib/en";
import { getI18n } from "@/lib/i18n-server";
import { DETAIL_PAGES } from "@/lib/metiers";
import { constructMetadata } from "@/lib/utils";

const page = DETAIL_PAGES.immobilier;
const { t } = getI18n("en");

export const metadata = constructMetadata({
  title: t(page.meta.title),
  description: t(page.meta.description),
  path: page.path,
  lang: "en",
  keywords: EN_KEYWORDS[page.path],
});

export default function Page() {
  return <DetailPageView page={page} lang="en" />;
}
