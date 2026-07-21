import { useEffect, useRef } from "react";

import { useHero } from "./HeroProvider";

import PixelText from "../pixel/PixelText";

import useResponsivePixelSize from "../../hooks/useResponsivePixelSize";

export default function PixelLogo({

    text = "pixeloverflow"

}) {

    const { finishRegistration } = useHero();

    const containerRef = useRef(null);

    const { pixelSize, multiline } =
        useResponsivePixelSize(containerRef, text);

    useEffect(() => {

        const frame = requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                finishRegistration();
            });
        });

        return () => cancelAnimationFrame(frame);

    }, [finishRegistration]);

    return (

        <div
            ref={containerRef}
            className="pixel-logo"
        >

            <PixelText
                text={text}
                lines={
                    multiline
                        ? ["pixel", "overflow"]
                        : undefined
                }
                size={pixelSize}
            />

        </div>

    );

}