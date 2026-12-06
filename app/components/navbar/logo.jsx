import OffsetButton from "../offsetButton";

export default function Logo() {
    return (
        <div className="flex flex-row flex-1 lg:flex-none lg:w-1/4 h-full justify-start items-center pl-5">
            <OffsetButton href="/" radius="rounded-none" className="w-10 text-xl font-mono">
                A
            </OffsetButton>
        </div>
    )
}
