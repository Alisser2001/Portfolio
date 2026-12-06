import "../styles/global.css";
import NavBar from './sections/navbar';
import { Geist, JetBrains_Mono } from "next/font/google";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: 'Alidev - Portfolio',
  description: 'Estiven Muñoz, software developer focused on APIs, microservices, cloud and DevOps on Microsoft Azure.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrainsMono.variable}`}>
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  )
}
