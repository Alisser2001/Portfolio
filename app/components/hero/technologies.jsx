import technologies from "../../../content/technologies.json";

// Tarjeta de tecnologías agrupadas; las filas se reparten para igualar la altura de la columna de texto.
export default function Technologies() {
    return (
        <dl className="flex flex-col rounded-xl border border-line bg-surface px-6 animate-enter" style={{ animationDelay: "240ms" }}>
            {technologies.map(({ group, items }) => (
                <div key={group} className="grid flex-1 grid-cols-1 items-center gap-x-6 gap-y-1 py-3 sm:grid-cols-[7rem_1fr] border-t border-line first:border-t-0">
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
