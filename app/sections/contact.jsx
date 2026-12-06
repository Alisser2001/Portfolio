import Section from "../components/section";
import Details from "../components/contact/details";

// Franja encima del footer, no una sección con título grande.
export default function Contact() {
    return (
        <Section id="contact" spacing="mt-24">
            <Details />
        </Section>
    )
}
