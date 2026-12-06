import RevealSection from "../components/revealSection";
import Title from "../components/hero/title";
import Description from "../components/hero/description";

export default function Hero() {
    return (
        <RevealSection id="hero" spacing="md:pt-20 pt-28" className="min-h-[80dvh]">
            <Title />
            <Description />
        </RevealSection>
    )
}
