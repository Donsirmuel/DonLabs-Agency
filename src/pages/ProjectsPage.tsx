import Projects from "@/components/Projects";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useContent } from "@/lib/ContentProvider";
import { STATIC_PAGES, graphForRoute } from "@/lib/seo";

const ProjectsPage = () => {
  const { content } = useContent();
  const meta = STATIC_PAGES.projects;

  return (
    <main className="min-h-screen bg-background pt-20">
      <SEO {...meta} structuredData={graphForRoute(meta, content)} />
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs meta={meta} />
      </div>
      <div id="projects">
        <Projects />
      </div>
    </main>
  );
};

export default ProjectsPage;
