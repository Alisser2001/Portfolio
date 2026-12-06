export default function Description({ job }) {
    return (
        <div className="flex flex-col justify-center items-start w-full h-auto animate-fade-1">
            <h3 className="w-full flex flex-row justify-start items-center text-4xl font-bold h-auto mb-3">{job.role}</h3>
            <p className="w-full flex flex-row justify-start items-center text-2xl font-bold h-auto mb-3"><span className="text-blue-400">@</span> {job.company}</p>
            <p className="w-full flex flex-row justify-start items-center text-xl font-bold h-auto text-blue-400 mb-8">{job.start_date} - {job.end_date}</p>
            <ul className="flex flex-col w-full h-auto">
                {job.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex flex-row w-full h-auto justify-start items-start text-base font-normal leading-relaxed text-gray-200 mb-4">
                        <span aria-hidden="true" className="shrink-0 mr-3 mt-[9px] border-l-[8px] border-l-blue-400 border-y-[4px] border-y-transparent border-solid"></span>{responsibility}
                    </li>
                ))}
            </ul>
        </div>
    )
}
