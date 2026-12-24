import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { NewsSection } from "@/components/association/sections";

export const Route = createFileRoute("/news")({
  head: () => pageHead("/news", "الأخبار | جمعية الخير للجميع بني سويف", "أخبار ومقالات جمعية الخير للجميع في بني سويف: دعم الأيتام وذوي الهمم، كفالة الأسر الأكثر احتياجاً، الدعم الطبي، وحملات الشتاء والتكافل.", "CollectionPage"),
  component: NewsPage,
});
function NewsPage() { return <><PageHeading title="الأخبار والمقالات — جمعية الخير للجميع بني سويف" description="الأيتام وذوو الهمم والأسر الأولى بالرعاية — موضوعات عن أثر التكافل والدعم." /><NewsSection /></>; }