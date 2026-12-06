import technologies from "../../../content/technologies.json";

// Tecnologías agrupadas. Desde lg ocupa la columna derecha del hero.
export default function Technologies() {
    return (
        <dl className="border-b border-line animate-enter" style={{ animationDelay: "240ms" }}>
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
    )
}
