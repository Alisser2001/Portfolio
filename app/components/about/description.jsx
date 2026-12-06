import technologies from "../../../content/technologies.json";

// Párrafo y tabla comparten ancho (≈65 caracteres por línea) y borde izquierdo y derecho.
export default function Description() {
    return (
        <div className="w-full max-w-[36rem] self-start">
            <p className="text-fg-2 text-lg leading-relaxed">
                I have over 4 years of experience building applications, APIs and distributed architectures. My work covers CI/CD, infrastructure as code with Terraform, observability and security, as well as generative AI projects with Azure AI Foundry. I care about software that stays maintainable and scalable.
            </p>
            <dl className="mt-8 border-b border-line">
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
