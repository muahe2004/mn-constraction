import About from "../components/home/About";
import Hero from "../components/home/Hero";
import GetInTouch from "../components/home/GetInTouch";
import Services from "../components/home/Services";

export default function Home() {
    return (
        <main>
            <Hero />
            <About />
            <Services />
            <GetInTouch />
        </main>
    );
}
