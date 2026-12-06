import technologies from "../../../content/technologies.json";

// Hasta tablet: párrafo y tabla en una columna de ≈65 caracteres. Desde lg: dos columnas iguales,
// las mismas que Hero y Contact, con la tabla alineada al inicio del párrafo.
export default function Description() {
    return (
        <div className="w-full max-w-[36rem] self-start lg:max-w-none lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
            <p className="text-fg-2 text-lg leading-relaxed">
                I have over 4 years of experience building applications, APIs and distributed architectures. My work covers CI/CD, infrastructure as code with Terraform, observability and security, as well as generative AI projects with Azure AI Foundry. I care about software that stays maintainable and scalable.
            </p>
            <dl className="mt-8 lg:mt-0 border-b border-line">
                {technologies.map(({ group, items }) => (
                    <div key={group} className="grid grid-cols-1 sm:grid-cols-[7rem_1fr] gap-x-6 gap-y-1 py-3 border-t border-line">
                        <dt className="text-sm text-fg-3">{group}</dt>
                        <dd>
                            <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-fg-2">
                                {items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    )
}
