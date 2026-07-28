import { createContext, useCallback, useContext, useRef } from "react";

const MenuContext = createContext(null);

export function MenuProvider({ children }) {
  const pixels = useRef(new Map());

  const registerPixel = useCallback((id, element) => {
    pixels.current.set(id, element);
  }, []);

  const unregisterPixel = useCallback((id) => {
    pixels.current.delete(id);
  }, []);

  const getPixels = useCallback(() => {
    return [...pixels.current.values()];
  }, []);

  return (
    <MenuContext.Provider
      value={{
        registerPixel,
        unregisterPixel,
        getPixels,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);

  if (!context) {
    throw new Error("useMenu debe usarse dentro de MenuProvider.");
  }

  return context;
}