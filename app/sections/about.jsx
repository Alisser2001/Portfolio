import Section from "../components/section";
import SectionHeading from "../components/sectionHeading";
import Description from "../components/about/description";

export default function About() {
    return (
        <Section id="about">
            <SectionHeading title="About Me" />
            <Description />
        </Section>
    )
}
