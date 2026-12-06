import Image from "next/image";
import Link from "next/link";
import { ExternalLinkIcon, GithubFilledIcon } from "../icons";
import { TAG_CLASS } from "../tagClass";

function ProjectLink({ href, children }) {
    return (
        <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center whitespace-nowrap px-2 sm:px-4 py-2 text-sm font-medium text-fg bg-raised border border-line-strong rounded-lg hover:border-accent hover:text-accent transition-colors duration-150"
        >
            {children}
        </Link>
    )
}

export default function ProjectCard({ project }) {
    const hasLinks = Boolean(project.repo || project.link);

    return (
        <div className="flex flex-col h-full rounded-xl border border-line bg-surface hover:border-line-strong transition-colors duration-150">
            <div className="relative overflow-hidden rounded-t-xl">
                <Image
                    src={project.img}
                    alt={project.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                />
            </div>
            <div className="flex flex-col flex-1 p-6">
                <h3 className="text-xl font-medium text-fg mb-2">{project.title}</h3>
                <p className="mb-4 leading-relaxed text-sm text-fg-2">{project.description}</p>
                <div className={`flex flex-wrap gap-2 ${hasLinks ? "mb-6" : ""}`}>
                    {project.techs.map((tech) => (
                        <span
                            key={tech}
                            className={`${TAG_CLASS} px-2 py-0.5 text-xs`}
                        >
                            {tech}
                        </span>
                    ))}
                </div>
                {hasLinks && (
                    <div className="flex gap-3 mt-auto">
                        {project.repo && (
                            <ProjectLink href={project.repo}>
                                <GithubFilledIcon size={16} className="mr-2" />
                                Code
                            </ProjectLink>
                        )}
                        {project.link && (
                            <ProjectLink href={project.link}>
                                <ExternalLinkIcon size={16} className="mr-2" />
                                Live Demo
                            </ProjectLink>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
