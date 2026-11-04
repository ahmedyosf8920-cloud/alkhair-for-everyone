import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { WorkAreasSection, ProgramsSection } from "@/components/association/sections";

export const Route = createFileRoute("/activities")({
  head: () => pageHead("/activities", "أنشطة الجمعية ومجالات العمل | جمعية الخير للجميع", "مجالات عمل جمعية الخير للجميع في التنمية والمساعدات والصحة ورعاية الأسرة، ومبادرات الدعم المستهدفة في بني سويف ومصر.", "CollectionPage"),
  component: ActivitiesPage,
});
function ActivitiesPage() { return <><PageHeading title="أنشطة الجمعية ومجالات العمل" description="التنمية المجتمعية والرعاية الاجتماعية والصحية ومجالات الدعم المستهدفة." /><WorkAreasSection /><ProgramsSection /></>; }