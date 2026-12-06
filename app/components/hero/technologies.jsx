import technologies from "../../../content/technologies.json";

// Tarjeta de tecnologías agrupadas; las filas se reparten para igualar la altura de la columna de texto.
export default function Technologies({ className = "" }) {
    return (
        <dl className={`flex flex-col rounded-xl border border-line bg-surface px-5 sm:px-6 animate-enter ${className}`} style={{ animationDelay: "240ms" }}>
            {technologies.map(({ group, items }) => (
                <div key={group} className="grid flex-1 grid-cols-1 items-center gap-x-4 gap-y-1 py-3 lg:py-1.5 sm:grid-cols-[6.5rem_1fr] border-t border-line first:border-t-0">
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
