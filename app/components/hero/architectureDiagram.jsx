// Diagrama genérico de arquitectura: cliente, API, cola de eventos, base de datos y la ruta de entrega (CI/CD + IaC).
// Dos dibujos a tamaño real en lugar de uno reducido: así el texto se mantiene en 12px o más en cualquier ancho.
// El horizontal se ve en md–lg (debajo del texto) y desde xl (columna derecha); el vertical, por debajo de md y en lg–xl.

const NODE = "fill-surface stroke-fg-3";
const LABEL = "fill-fg font-mono text-xs";
const MUTED_LABEL = "fill-fg-3 font-mono text-xs";
const LINE = "fill-none stroke-fg-3";
const LINE_MAIN = "fill-none stroke-accent";

function Node({ x, y, w, h, label, main = false }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} className={main ? "fill-surface stroke-accent" : NODE} strokeWidth="1" />
            <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="central" className={LABEL}>{label}</text>
        </g>
    )
}

function Arrows({ id }) {
    return (
        <defs>
            <marker id={`${id}-muted`} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0 0L8 4L0 8z" className="fill-fg-3" />
            </marker>
            <marker id={`${id}-main`} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0 0L8 4L0 8z" className="fill-accent" />
            </marker>
        </defs>
    )
}

function Edge({ d, id, main = false, dashed = false }) {
    return (
        <path
            d={d}
            className={main ? LINE_MAIN : LINE}
            strokeWidth="1.5"
            strokeDasharray={dashed ? "4 4" : undefined}
            markerEnd={`url(#${id}-${main ? "main" : "muted"})`}
        />
    )
}

const TITLE = "Architecture overview";
const DESCRIPTION = "A client calls an API. The API reads and writes a database and publishes to an event queue. A CI/CD pipeline runs infrastructure as code, which provisions the environment where the API, the queue and the database run.";

// Escritorio: horizontal.
function WideDiagram() {
    const id = "arch-wide";
    return (
        <svg role="img" aria-labelledby={`${id}-title ${id}-desc`} viewBox="-1 -1 482 314" className="hidden md:block lg:hidden xl:block w-full max-w-[482px] xl:w-[482px] h-auto">
            <title id={`${id}-title`}>{TITLE}</title>
            <desc id={`${id}-desc`}>{DESCRIPTION}</desc>
            <Arrows id={id} />
            <rect x="136" y="16" width="344" height="208" className="fill-none stroke-fg-3/50" strokeWidth="1" strokeDasharray="4 4" />
            <Edge id={id} main d="M104 62H160" />
            <Edge id={id} main d="M272 62H344" />
            <Edge id={id} d="M216 84V156" />
            <Edge id={id} d="M148 290H196" />
            <Edge id={id} dashed d="M252 268V224" />
            <Node x={0} y={40} w={104} h={44} label="Client" />
            <Node x={160} y={40} w={112} h={44} label="API" main />
            <Node x={344} y={40} w={112} h={44} label="Event queue" />
            <Node x={160} y={156} w={112} h={44} label="Database" />
            <Node x={0} y={268} w={148} h={44} label="CI/CD pipeline" />
            <Node x={196} y={268} w={112} h={44} label="IaC" />
            <text x="264" y="250" dominantBaseline="central" className={MUTED_LABEL}>provisions</text>
        </svg>
    )
}

// Móvil: vertical y simplificado de ancho, no reducido.
function NarrowDiagram() {
    const id = "arch-narrow";
    return (
        <svg role="img" aria-labelledby={`${id}-title ${id}-desc`} viewBox="-1 -1 290 342" className="block md:hidden lg:block xl:hidden w-full max-w-xs lg:w-[290px] h-auto">
            <title id={`${id}-title`}>{TITLE}</title>
            <desc id={`${id}-desc`}>{DESCRIPTION}</desc>
            <Arrows id={id} />
            <rect x="0" y="64" width="288" height="180" className="fill-none stroke-fg-3/50" strokeWidth="1" strokeDasharray="4 4" />
            <Edge id={id} main d="M144 40V88" />
            <Edge id={id} d="M144 128V156H78V184" />
            <Edge id={id} main d="M144 156H210V184" />
            <Edge id={id} d="M130 320H158" />
            <Edge id={id} dashed d="M223 300V244" />
            <Node x={72} y={0} w={144} h={40} label="Client" />
            <Node x={72} y={88} w={144} h={40} label="API" main />
            <Node x={16} y={184} w={124} h={40} label="Database" />
            <Node x={148} y={184} w={124} h={40} label="Event queue" />
            <Node x={0} y={300} w={130} h={40} label="CI/CD pipeline" />
            <Node x={158} y={300} w={130} h={40} label="IaC" />
            <text x="213" y="272" textAnchor="end" dominantBaseline="central" className={MUTED_LABEL}>provisions</text>
        </svg>
    )
}

export default function ArchitectureDiagram() {
    return (
        <>
            <WideDiagram />
            <NarrowDiagram />
        </>
    )
}
