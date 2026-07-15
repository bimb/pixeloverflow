import { HeroProvider } from "./HeroProvider";
import PixelLogo from "./PixelLogo";
import PixelReveal from "./PixelReveal";

export default function Hero() {

    return (

        <HeroProvider>

            <section className="hero">

                <PixelLogo />

                <PixelReveal />

            </section>

        </HeroProvider>

    );

}