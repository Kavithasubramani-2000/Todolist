import React, { createContext, useMemo, useState, useEffect } from "react";
import { createTheme, ThemeProvider as MUIThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

export const ThemeContext = createContext({
  themeName: "light",
  setThemeName: () => {},
  toggleTheme: () => {},
  themes: [],
});

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(() => localStorage.getItem("app-theme") || "light");

  const themes = useMemo(() => ["light", "dark", "deepGreen", "maroon", "purple"], []);

  const themeConfig = useMemo(
    () => ({
      light: {
        palette: {
          mode: "light",
          primary: { main: "#333333" },
          background: { default: "#f5f5f5", paper: "#fff" },
        },
      },
      dark: {
        palette: {
          mode: "dark",
          primary: { main: "#ffffff" },
          background: { default: "#121212", paper: "#1e1e1e" },
        },
      },
      deepGreen: {
        palette: {
          mode: "dark",
          primary: { main: "#006400" },
          background: { default: "#001a00", paper: "#002b00" },
        },
      },
      maroon: {
        palette: {
          mode: "dark",
          primary: { main: "#800000" },
          background: { default: "#1a0000", paper: "#330000" },
        },
      },
      purple: {
        palette: {
          mode: "dark",
          primary: { main: "#6a0dad" },
          background: { default: "#120018", paper: "#1e0030" },
        },
      },
    }),
    []
  );

  const toggleTheme = () => {
    const currentIndex = themes.indexOf(themeName);
    const nextIndex = (currentIndex + 1) % themes.length;
    setThemeName(themes[nextIndex]);
  };

  useEffect(() => {
    localStorage.setItem("app-theme", themeName);
  }, [themeName]);

  const muiTheme = useMemo(
    () =>
      createTheme({
        ...themeConfig[themeName],
        typography: { fontFamily: "Poppins, sans-serif" },
      }),
    [themeConfig, themeName]
  );

  return (
    <ThemeContext.Provider value={{ themeName, setThemeName, toggleTheme, themes }}>
      <MUIThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </MUIThemeProvider>
    </ThemeContext.Provider>
  );
}
