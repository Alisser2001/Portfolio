export default function Title() {
    return (
        <div className="w-full">
            <h1 className='text-5xl sm:text-6xl lg:text-5xl xl:text-6xl font-semibold tracking-[-0.025em] mb-4 text-left animate-enter'>Estiven Muñoz</h1>
            <p className='text-2xl sm:text-3xl text-fg text-left text-balance animate-enter' style={{ animationDelay: "60ms" }}>I build backend and cloud systems.</p>
            <p className='max-w-xl text-fg-2 text-lg mt-5 text-left leading-relaxed animate-enter' style={{ animationDelay: "120ms" }}>
                Software developer with over 4 years of experience building APIs, microservices and distributed architectures, mostly on Microsoft Azure, plus web and mobile apps. My work covers CI/CD, infrastructure as code with Terraform, observability, security and generative AI with Azure AI Foundry. I care about software that stays maintainable and scalable.
            </p>
        </div>
    )
}