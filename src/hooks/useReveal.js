import { useEffect, useState } from "react";

export default function useReveal(pixels) {

    const [state, setState] = useState([]);

    useEffect(() => {

        const shuffled = [...pixels]
            .sort(() => Math.random() - 0.5)
            .map((pixel, index) => ({
                ...pixel,
                revealed: false,
                delay: index * 20
            }));

        setState(shuffled);

    }, [pixels]);

    return state;

}