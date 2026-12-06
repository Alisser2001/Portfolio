import Section from "../components/section";
import Title from "../components/hero/title";
import Description from "../components/hero/description";
import ArchitectureDiagram from "../components/hero/architectureDiagram";

export default function Hero() {
    return (
        <Section id="hero" spacing="pt-28 lg:pt-20" className="min-h-[80dvh]">
            <div className="grid w-full gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                <div>
                    <Title />
                    <Description />
                </div>
                <div className="flex justify-center md:justify-start lg:justify-end animate-enter" style={{ animationDelay: "240ms" }}>
                    <ArchitectureDiagram />
                </div>
            </div>
        </Section>
    )
}
