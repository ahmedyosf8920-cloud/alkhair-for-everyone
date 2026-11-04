import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { NewsSection } from "@/components/association/sections";

export const Route = createFileRoute("/news")({
  head: () => pageHead("/news", "الأخبار والمقالات | جمعية الخير للجميع بني سويف", "مقالات تعريفية عن دعم الأيتام وتمكين ذوي الهمم والأسر الأكثر احتياجاً، وكفالة الأسرة والدعم الطبي في بني سويف.", "CollectionPage"),
  component: NewsPage,
});
function NewsPage() { return <><PageHeading title="الأخبار والمقالات" description="الأيتام وذوو الهمم والأسر الأولى بالرعاية — موضوعات عن أثر التكافل والدعم." /><NewsSection /></>; }