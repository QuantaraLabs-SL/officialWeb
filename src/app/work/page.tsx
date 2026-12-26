import { ogImages, pageMetadata } from "@/lib/seo";
import { projects } from "@/content/site";
import {
  PageHero,
  Section,
  ProjectCard,
  Closing,
} from "@/components/editorial/Shared";
export const metadata = pageMetadata(
  "Selected work and demonstrations",
  "Explore Quantara Labs ventures, independent projects and software demonstrations.",
  "/work",
  ogImages.work,
);
export default function Work() {
  return (
    <>
      <PageHero
        label="Selected work"
        title="Practical software systems, ventures and working demonstrations."
        description="Explore examples of operational software. Each project is labelled by its actual type and status."
        cta={false}
      />
      <Section>
        <div className="project-pair" style={{ borderTop: 0, paddingTop: 0 }}>
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>
      <Closing title="Have an operational bottleneck you want to solve?" />
    </>
  );
}
