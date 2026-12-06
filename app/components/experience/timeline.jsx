import { ChevronDownIcon } from "../icons";

const dates = (job) => `${job.start_date} - ${job.end_date}`;

// El trabajo en curso (el que termina en "Present") lleva el nodo relleno.
function Node({ job, className }) {
    return (
        <span
            aria-hidden="true"
            className={`absolute -left-1.5 h-2.5 w-2.5 border ${job.end_date === "Present" ? "border-accent bg-accent" : "border-fg-3 bg-background"} ${className}`}
        ></span>
    )
}

function Responsibilities({ job }) {
    return (
        <ul className="flex flex-col gap-3">
            {job.responsibilities.map((responsibility) => (
                <li key={responsibility} className="relative pl-4 leading-relaxed text-fg-2 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:bg-fg-3">
                    {responsibility}
                </li>
            ))}
        </ul>
    )
}

// Escritorio: todo a la vista. Sin <details>, así nada queda enfocable sin hacer nada.
function WideTimeline({ jobs }) {
    return (
        <ol className="hidden md:block w-full">
            {jobs.map((job, index) => (
                <li key={job.company} className="grid grid-cols-[13.5rem_1fr] gap-x-8">
                    <p className="pt-1.5 font-mono text-xs whitespace-nowrap text-fg-3">{dates(job)}</p>
                    <div className={`relative border-l border-line-strong pl-8 ${index < jobs.length - 1 ? "pb-12" : ""}`}>
                        <Node job={job} className="top-2" />
                        <h3 className="text-xl font-medium tracking-tight text-fg">{job.role}</h3>
                        <p className="mt-1 mb-4 text-fg-2"><span className="mr-1 text-fg-3">@</span> {job.company}</p>
                        <Responsibilities job={job} />
                    </div>
                </li>
            ))}
        </ol>
    )
}

// Móvil: cada cargo se pliega con <details> nativo (teclado y sin JavaScript); el primero va abierto.
function NarrowTimeline({ jobs }) {
    return (
        <ol className="md:hidden w-full ml-1.5 border-l border-line-strong">
            {jobs.map((job, index) => (
                <li key={job.company} className={`relative pl-5 ${index < jobs.length - 1 ? "pb-6" : ""}`}>
                    <Node job={job} className="top-3" />
                    <details open={index === 0} className="group">
                        <summary className="flex min-h-11 items-start justify-between gap-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            <span>
                                <span className="block font-medium text-fg">{job.role}</span>
                                <span className="block text-sm text-fg-2"><span className="mr-1 text-fg-3">@</span> {job.company}</span>
                                <span className="block mt-1 font-mono text-xs text-fg-3">{dates(job)}</span>
                            </span>
                            <ChevronDownIcon size={20} className="mt-0.5 shrink-0 text-fg-3 transition-transform duration-150 group-open:rotate-180" />
                        </summary>
                        <div className="pt-3 pb-2">
                            <Responsibilities job={job} />
                        </div>
                    </details>
                </li>
            ))}
        </ol>
    )
}

export default function Timeline({ jobs }) {
    return (
        <>
            <WideTimeline jobs={jobs} />
            <NarrowTimeline jobs={jobs} />
        </>
    )
}
