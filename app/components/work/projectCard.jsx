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
            className="flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-transparent border border-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
        >
            {children}
        </Link>
    )
}

export default function ProjectCard({ project }) {
    return (
        <div className="h-full rounded-xl border border-blue-400/30 hover:border-blue-400 transition-colors duration-200 text-blue-400">
            <div className="relative overflow-hidden rounded-t-xl">
                <Image
                    src={project.img}
                    alt={project.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                />
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="mb-4 leading-relaxed text-sm text-gray-200 line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.techs.map((tech) => (
                        <span
                            key={tech}
                            className={`${TAG_CLASS} px-2.5 py-0.5 text-xs`}
                        >
                            {tech}
                        </span>
                    ))}
                </div>
                <div className="flex gap-3">
                    <ProjectLink href={project.repo}>
                        <GithubFilledIcon size={16} className="mr-2" />
                        Code
                    </ProjectLink>
                    {project.link && (
                        <ProjectLink href={project.link}>
                            <ExternalLinkIcon size={16} className="mr-2" />
                            Live Demo
                        </ProjectLink>
                    )}
                </div>
            </div>
        </div>
    )
}
