import experience from "../../content/experience.json";
import Section from "../components/section";
import SectionHeading from "../components/sectionHeading";
import Timeline from "../components/experience/timeline";

export default function Experience() {
    return (
        <Section id="experience">
            <SectionHeading title="Where I’ve Worked" />
            <Timeline jobs={experience} />
        </Section>
    )
}
