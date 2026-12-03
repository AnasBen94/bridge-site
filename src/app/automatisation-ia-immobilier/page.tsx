import DetailPageView from "@/components/detail-page";
import { DETAIL_PAGES } from "@/lib/metiers";
import { constructMetadata } from "@/lib/utils";

const page = DETAIL_PAGES.immobilier;

export const metadata = constructMetadata({
  title: page.meta.title,
  description: page.meta.description,
  path: page.path,
  keywords: page.meta.keywords,
});

export default function Page() {
  return <DetailPageView page={page} />;
}
