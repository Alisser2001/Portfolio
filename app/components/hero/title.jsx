export default function Title() {
    return (
        <div>
            <h1 className='text-5xl sm:text-6xl lg:text-7xl font-black mb-5 text-left animate-fade-bottom-y-2' style={{ animationDelay: ".8s" }}>Estiven Muñoz</h1>
            <p className='text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-300 xl:mb-5 text-left animate-fade-bottom-y-3' style={{ animationDelay: ".8s" }}>I build backend systems.</p>
            <p className='lg:w-4/5 text-gray-200 text-lg mt-5 text-left leading-relaxed animate-fade-bottom-y-4' style={{ animationDelay: ".8s" }}>
                Backend developer working across the full stack. I design APIs and microservices with Python and FastAPI, and build web and mobile apps with TypeScript, Next.js and React Native.
            </p>
        </div>
    )
}