import {Leading} from "@/components/about-page/leading.tsx";
import {WorkExperience} from "@/components/about-page/work-experience.tsx";
import {KnowledgeExplorer} from "@/components/about-page/knowledge-explorer.tsx";

export function MainPage() {
  return <>
    <Leading/>
    <div className="mt-10 space-y-10 md:mt-12 md:space-y-12">
      <WorkExperience/>
      <KnowledgeExplorer/>
    </div>
  </>;
}
