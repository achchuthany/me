import { createContext } from "react";
import { useDarkMode } from "../hooks/useDarkMode";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const { isDarkMode, toggleDarkMode, setDarkMode } = useDarkMode();

  const value = {
    isDarkMode,
    toggleDarkMode,
    setDarkMode,
    theme: isDarkMode ? "dark" : "light",
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export default ThemeContext;
