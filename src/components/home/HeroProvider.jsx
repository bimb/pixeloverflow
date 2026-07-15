import {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
} from "react";

const HeroContext = createContext(null);

export function HeroProvider({ children }) {
  // Registro de todos los píxeles
  const pixels = useRef(new Map());

  // El Hero está listo para animarse
  const [ready, setReady] = useState(false);

const registerPixel = useCallback((pixel) => {

    if (!pixel.wrapper) return;

    pixels.current.set(pixel.id, pixel);

}, []);

  const unregisterPixel = useCallback((id) => {
    pixels.current.delete(id);
  }, []);

  // Devuelve todos los píxeles como Array
  const getPixels = useCallback(() => {
    return [...pixels.current.values()];
  }, []);

  // Devuelve un píxel específico
  const getPixel = useCallback((id) => {
    return pixels.current.get(id);
  }, []);

  const finishRegistration = useCallback(() => {
    setReady(true);
  }, []);

  const resetRegistration = useCallback(() => {
    pixels.current.clear();
    setReady(false);
  }, []);

  return (
    <HeroContext.Provider
      value={{
        ready,

        registerPixel,
        unregisterPixel,

        getPixels,
        getPixel,

        finishRegistration,
        resetRegistration,
      }}
    >
      {children}
    </HeroContext.Provider>
  );
}

export function useHero() {
  const context = useContext(HeroContext);

  if (!context) {
    throw new Error(
      "useHero debe usarse dentro de HeroProvider."
    );
  }

  return context;
}