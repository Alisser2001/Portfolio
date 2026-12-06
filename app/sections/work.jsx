import projects from "../../content/projects.json";
import Section from "../components/section";
import SectionHeading from "../components/sectionHeading";
import ProjectCard from "../components/work/projectCard";

export default function Work() {
    return (
        <Section id="work">
            <SectionHeading title="My Work" />
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <li key={project.title}>
                        <ProjectCard project={project} />
                    </li>
                ))}
            </ul>
        </Section>
    )
}
