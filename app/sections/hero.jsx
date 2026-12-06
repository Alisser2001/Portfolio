import Image from "next/image";
import Section from "../components/section";
import Technologies from "../components/hero/technologies";

// Cabecera en fila (foto + nombre y lema); debajo, presentación a la izquierda y tecnologías en una tarjeta.
// Desde lg: columna izquierda = cabecera + párrafo (dos filas); la tarjeta ocupa las dos filas y se estira a su alto.
// En móvil todo va en una columna: foto, nombre, lema, párrafo y tecnologías.
// Móvil y tablet: -mb-12 acorta el hueco hasta la sección siguiente (80px). Desde lg: 104px bajo la navbar (80px) y el hueco normal (mt-32) hasta la siguiente.
export default function Hero() {
    return (
        <Section id="hero" spacing="pt-28 lg:pt-[11.5rem] -mb-12 lg:mb-0">
            <div className="grid w-full gap-x-12 gap-y-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12 xl:gap-y-8">
                <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6 lg:items-start lg:col-start-1 lg:row-start-1">
                    <div className="w-24 lg:w-20 xl:w-24 shrink-0 aspect-square overflow-hidden rounded-xl border border-line-strong animate-enter">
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
                        <h1 className="text-5xl sm:text-6xl lg:text-4xl xl:text-5xl font-semibold tracking-[-0.025em] mb-2 animate-enter">Estiven Muñoz</h1>
                        <p className="text-2xl sm:text-3xl lg:text-xl xl:text-2xl text-fg animate-enter" style={{ animationDelay: "60ms" }}>I build backend and cloud systems.</p>
                    </div>
                </header>
                <div className="lg:col-start-1 lg:row-start-2">
                    <p className="max-w-xl text-fg-2 text-lg lg:text-xl leading-relaxed animate-enter" style={{ animationDelay: "120ms" }}>
                        Software developer with over 4 years of experience building APIs, microservices and distributed architectures, mostly on Microsoft Azure, plus web and mobile apps. My work covers CI/CD, infrastructure as code with Terraform, observability, security and generative AI with Azure AI Foundry. I care about software that stays maintainable and scalable.
                    </p>
                </div>
                <Technologies className="lg:col-start-2 lg:row-start-1 lg:row-span-2" />
            </div>
        </Section>
    )
}
