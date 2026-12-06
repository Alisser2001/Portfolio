import projects from "../../content/projects.json";
import Section from "../components/section";
import SectionHeading from "../components/sectionHeading";
import { CompactProject, FeaturedProject } from "../components/work/projectCard";

// Destacados y compactos salen de projects.json, cada grupo en su orden. Sin destacados no se pinta su lista.
const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

export default function Work() {
    return (
        <Section id="work">
            <SectionHeading title="My Work" />
            {featured.length > 0 && (
                <ul className="flex flex-col gap-4 lg:gap-6 w-full">
                    {featured.map((project) => (
                        <li key={project.title}>
                            <FeaturedProject project={project} />
                        </li>
                    ))}
                </ul>
            )}
            {others.length > 0 && (
                <ul className={`grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 w-full ${featured.length > 0 ? "mt-3 md:mt-6" : ""}`}>
                    {others.map((project) => (
                        <li key={project.title}>
                            <CompactProject project={project} />
                        </li>
                    ))}
                </ul>
            )}
        </Section>
    )
}
