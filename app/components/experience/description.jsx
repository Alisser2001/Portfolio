export default function Description({ job }) {
    return (
        <div className="flex flex-col justify-center items-start w-full h-auto">
            <h3 className="w-full flex flex-row justify-start items-center text-2xl lg:text-3xl font-semibold tracking-tight text-fg h-auto mb-2">{job.role}</h3>
            <p className="w-full flex flex-row justify-start items-center text-lg font-medium text-fg h-auto mb-2"><span className="text-fg-3 mr-1">@</span> {job.company}</p>
            <p className="w-full flex flex-row justify-start items-center font-mono text-sm h-auto text-fg-3 mb-8">{job.start_date} - {job.end_date}</p>
            <ul className="flex flex-col w-full h-auto">
                {job.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex flex-row w-full h-auto justify-start items-start text-base leading-relaxed text-fg-2 mb-3">
                        <span aria-hidden="true" className="shrink-0 mr-3 mt-[9px] border-l-[8px] border-l-fg-3 border-y-[4px] border-y-transparent border-solid"></span>{responsibility}
                    </li>
                ))}
            </ul>
        </div>
    )
}
