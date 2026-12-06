import Contact from './sections/contact';
import Hero from './sections/hero';
import About from './sections/about';
import Footer from './sections/footer';
import Work from './sections/work';
import Experience from './sections/experience';

// La página es estática: se regenera a diario para que el año del footer no se quede atrás.
export const revalidate = 86400;

export default function Page() {
    return (
        <main className="flex flex-col w-[95%] lg:w-[75%] h-auto justify-center items-center">
            <Hero />
            <About />
            <Work />
            <Experience />
            <Contact />
            <Footer />
        </main>
    );
}
