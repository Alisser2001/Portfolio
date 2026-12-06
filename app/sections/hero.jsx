import Image from "next/image";
import Section from "../components/section";
import Technologies from "../components/hero/technologies";

// Cabecera en fila (foto + nombre y lema); debajo, presentación a la izquierda y tecnologías en una tarjeta.
// El párrafo va arriba, a continuación de la cabecera; desde lg sube a text-xl para acercarse a la altura de la tarjeta.
// En móvil todo va en una columna: foto, nombre, lema, párrafo y tecnologías.
// -mb-12 acorta el hueco hasta la sección siguiente (mt-32 → 80px).
export default function Hero() {
    return (
        <Section id="hero" spacing="pt-28 lg:pt-[8.25rem] -mb-12">
            <div className="grid w-full gap-x-12 gap-y-8 lg:grid-cols-2">
                <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6 lg:col-span-2">
                    <div className="w-24 shrink-0 aspect-square overflow-hidden rounded-xl border border-line-strong animate-enter">
                        <Image
                            src="/perfil.jpg"
                            alt="Portrait of Estiven Muñoz, with curly dark hair and a black shirt, against a blue background"
                            width={496}
                            height={503}
                            sizes="96px"
                            priority
                            className="w-full h-full object-cover saturate-[.7] brightness-90"
                        />
                    </div>
                    <div>
                        <h1 className="text-5xl sm:text-6xl font-semibold tracking-[-0.025em] mb-2 animate-enter">Estiven Muñoz</h1>
                        <p className="text-2xl sm:text-3xl text-fg animate-enter" style={{ animationDelay: "60ms" }}>I build backend and cloud systems.</p>
                    </div>
                </header>
                <div>
                    <p className="max-w-xl text-fg-2 text-lg lg:text-xl leading-relaxed animate-enter" style={{ animationDelay: "120ms" }}>
                        Software developer with over 4 years of experience building APIs, microservices and distributed architectures, mostly on Microsoft Azure, plus web and mobile apps. My work covers CI/CD, infrastructure as code with Terraform, observability, security and generative AI with Azure AI Foundry. I care about software that stays maintainable and scalable.
                    </p>
                </div>
                <Technologies />
            </div>
        </Section>
    )
}
