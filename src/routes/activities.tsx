import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { WorkAreasSection, ProgramsSection } from "@/components/association/sections";

export const Route = createFileRoute("/activities")({
  head: () => pageHead("/activities", "أنشطة ومشروعات الجمعية | جمعية الخير للجميع بني سويف", "أنشطة ومشروعات جمعية الخير للجميع في بني سويف: مساعدات غذائية وعينية، كفالة أسر وأيتام، رعاية صحية، بطاطين الشتاء، دعم ذوي الهمم والتطوع.", "CollectionPage"),
  component: ActivitiesPage,
});
function ActivitiesPage() { return <><PageHeading title="أنشطة ومشروعات جمعية الخير للجميع في بني سويف" description="التنمية المجتمعية والرعاية الاجتماعية والصحية ومجالات الدعم المستهدفة." /><WorkAreasSection /><ProgramsSection /></>; }