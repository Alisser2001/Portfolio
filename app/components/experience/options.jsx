const NEXT_KEYS = ["ArrowRight", "ArrowDown"];
const PREVIOUS_KEYS = ["ArrowLeft", "ArrowUp"];

export default function Options({ jobs, selectedJob, onSelect }) {
    const handleKeyDown = (event, index) => {
        let target;
        if (NEXT_KEYS.includes(event.key)) target = (index + 1) % jobs.length;
        else if (PREVIOUS_KEYS.includes(event.key)) target = (index - 1 + jobs.length) % jobs.length;
        else if (event.key === "Home") target = 0;
        else if (event.key === "End") target = jobs.length - 1;
        else return;
        event.preventDefault();
        onSelect(jobs[target]);
        event.currentTarget.parentElement.children[target].focus();
    }

    return (
        <div className="w-full md:w-[30%] mb-10 md:mb-0">
            <div role="tablist" aria-label="Where I’ve Worked" className="flex flex-row md:flex-col justify-start md:justify-center items-center h-auto md:border-l-2 md:border-l-blue-400 w-full overflow-x-auto md:overflow-x-hidden">
                {jobs.map((job, index) => {
                    const isSelected = selectedJob.company === job.company;
                    return (
                        <button
                            key={job.company}
                            type="button"
                            role="tab"
                            id={`experience-tab-${index}`}
                            aria-selected={isSelected}
                            aria-controls="experience-panel"
                            tabIndex={isSelected ? 0 : -1}
                            onClick={() => onSelect(job)}
                            onKeyDown={(event) => handleKeyDown(event, index)}
                            className={`rounded-lg md:rounded-none flex flex-row shrink-0 w-auto md:w-full min-w-max md:min-w-0 h-auto py-3 px-5 text-left font-bold text-lg cursor-pointer hover:bg-blue-400 hover:bg-opacity-30 whitespace-nowrap md:whitespace-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 focus-visible:-outline-offset-2 ${isSelected ? "bg-blue-400 bg-opacity-30 md:border-l-4 border-b-0 border-blue-400 md:border-l-blue-400 text-blue-400" : ""}`}
                        >
                            {job.company}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
