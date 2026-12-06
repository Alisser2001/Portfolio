import RevealSection from "../components/revealSection";
import SectionHeading from "../components/sectionHeading";
import Details from "../components/contact/details";

export default function Contact() {
    return (
        <RevealSection id="contact">
            <SectionHeading title="Say Hello" align="right" />
            <Details />
        </RevealSection>
    )
}
