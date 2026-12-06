import OffsetButton from "../offsetButton";
import CopyEmailButton from "./copyEmailButton";
import { MailIcon } from "../icons";
import { EMAIL } from "./email";

// Franja centrada: saludo y frase arriba, los dos botones en fila debajo y el aviso de copiar bajo ellos.
export default function Details() {
    return (
        <div className="flex w-full flex-col items-center text-center">
            <h2 className="text-2xl font-medium tracking-tight text-fg mb-2">Say Hello</h2>
            <p className="max-w-xl text-fg-2 text-sm leading-relaxed mb-6">
                I&apos;m open to new opportunities. If you have a project, a question or just want to say hello, send me an email.
            </p>
            <CopyEmailButton>
                <OffsetButton href={`mailto:${EMAIL}`} className="w-40 text-base">
                    <MailIcon className="mr-2" />
                    Email me
                </OffsetButton>
            </CopyEmailButton>
        </div>
    )
}
