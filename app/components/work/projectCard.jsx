import Image from "next/image";
import Link from "next/link";
import { ExternalLinkIcon, GithubFilledIcon } from "../icons";
import { TAG_CLASS } from "../tagClass";

// Las capturas son casi blancas: se atenúan siempre (en táctil no hay hover) y recuperan el brillo al señalar o enfocar.
const SCREENSHOT_CLASS = "w-full h-full object-cover brightness-[.85] group-hover:brightness-100 group-focus-within:brightness-100 transition-[filter] duration-150";
const FRAME_CLASS = "aspect-[2/1] overflow-hidden rounded-md border border-line";
const CARD_CLASS = "group h-full rounded-xl border border-line bg-surface hover:border-line-strong transition-colors duration-150";

function Screenshot({ project, sizes, className = "" }) {
    return (
        <div className={`${FRAME_CLASS} ${className}`}>
            <Image src={project.img} alt={project.title} width={1200} height={600} sizes={sizes} className={SCREENSHOT_CLASS} />
        </div>
    )
}

function ProjectLinks({ project, className = "" }) {
    if (!project.repo && !project.link) return null;

    const links = [
        { href: project.repo, label: "Code", Icon: GithubFilledIcon },
        { href: project.link, label: "Live Demo", Icon: ExternalLinkIcon },
    ].filter(({ href }) => href);

    return (
        <div className={`flex flex-wrap gap-3 ${className}`}>
            {links.map(({ href, label, Icon }) => (
                <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center h-11 px-4 whitespace-nowrap text-sm font-medium text-fg bg-raised border border-line-strong rounded-lg hover:border-accent hover:text-accent transition-colors duration-150"
                >
                    <Icon size={16} className="mr-2" />
                    {label}
                </Link>
            ))}
        </div>
    )
}

export function FeaturedProject({ project }) {
    return (
        <article className={`${CARD_CLASS} grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-4 lg:gap-8 p-3 sm:p-5`}>
            <Screenshot project={project} sizes="(min-width: 1024px) 45vw, 95vw" className="lg:col-span-7" />
            <div className="lg:col-span-5 px-1 pb-1 lg:p-0">
                <h3 className="text-2xl font-medium tracking-tight text-fg mb-2">{project.title}</h3>
                <p className="leading-relaxed text-base text-fg-2">{project.description}</p>
                <ul className="flex flex-wrap gap-2 mt-4">
                    {project.techs.map((tech) => (
                        <li key={tech} className={`${TAG_CLASS} px-2 py-0.5 text-xs`}>{tech}</li>
                    ))}
                </ul>
                <ProjectLinks project={project} className="mt-5" />
            </div>
        </article>
    )
}

export function CompactProject({ project }) {
    return (
        <article className={`${CARD_CLASS} flex flex-col p-3 sm:p-4`}>
            <div className="flex items-center gap-3 sm:gap-4">
                <Screenshot project={project} sizes="(min-width: 640px) 180px, 40vw" className="shrink-0 w-2/5 max-w-[11rem]" />
                <h3 className="min-w-0 text-lg font-medium leading-snug text-fg">{project.title}</h3>
            </div>
            <p className="mt-3 leading-relaxed text-sm text-fg-2">{project.description}</p>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 mt-3 font-mono text-xs text-fg-3">
                {project.techs.map((tech) => (
                    <li key={tech}>{tech}</li>
                ))}
            </ul>
            <ProjectLinks project={project} className="mt-auto pt-3" />
        </article>
    )
}
