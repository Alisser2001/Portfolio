import "../styles/global.css";
import NavBar from './sections/navbar';
import { JetBrains_Mono } from "next/font/google";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: 'Alidev - Portfolio',
  description: 'Estiven Muñoz, full stack web developer focused on back-end development with Python and TypeScript. Projects, work experience and contact.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  )
}
