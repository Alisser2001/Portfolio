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
  description: 'Estiven Muñoz, software developer focused on APIs, microservices, cloud and DevOps on Microsoft Azure.',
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
