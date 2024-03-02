import { createContext, ReactNode, useMemo, useState } from "react"

import { CssBaseline, useMediaQuery } from "@mui/material"
import { amber, blue, brown, green, grey, orange, purple, red, teal, yellow } from "@mui/material/colors"
import { createTheme } from "@mui/material/styles"
import ThemeProvider from "@mui/material/styles/ThemeProvider"

declare module "@mui/material/styles" {
  interface Palette {
    chip5: Palette["primary"]
    chip10: Palette["primary"]
    chip25: Palette["primary"]
    chip50: Palette["primary"]
    chip100: Palette["primary"]
    table: Palette["primary"]
    tableBorder: Palette["primary"]
  }

  interface PaletteOptions {
    chip5: PaletteOptions["primary"]
    chip10: Palette["primary"]
    chip25: Palette["primary"]
    chip50: Palette["primary"]
    chip100: Palette["primary"]
    table: Palette["primary"]
    tableBorder: Palette["primary"]
  }
}

export const ColorModeContext = createContext({ toggleColorMode: () => {} })

const ToggleColorMode = (props: { children: ReactNode }) => {
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)")

  const [mode, setMode] = useState<"light" | "dark">(prefersDarkMode ? "dark" : "light")
  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === "light" ? "dark" : "light"))
      },
    }),
    [],
  )

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light"
            ? {
                // palette values for light mode
                primary: amber,
                divider: amber[200],
                text: {
                  primary: grey[900],
                  secondary: grey[800],
                },
              }
            : {
                // palette values for dark mode
                primary: teal,
                divider: teal[700],
                background: {
                  default: teal[900],
                  paper: teal[900],
                },
                text: {
                  primary: "#fff",
                  secondary: grey[500],
                },
              }),
          chip5: {
            ...blue,
            contrastText: "#fff",
            main: blue[700],
            light: blue[400],
            dark: blue[800],
          },
          chip10: {
            ...green,
            contrastText: "#fff",
            main: green[700],
            light: green[400],
            dark: green[800],
          },
          chip25: {
            ...orange,
            contrastText: "#fff",
            main: orange[700],
            light: orange[400],
            dark: orange[800],
          },
          chip50: {
            ...red,
            contrastText: "#fff",
            main: red[700],
            light: red[400],
            dark: red[800],
          },
          chip100: {
            ...purple,
            contrastText: "#fff",
            main: purple[700],
            light: purple[400],
            dark: purple[800],
          },
          table: {
            ...brown,
            contrastText: "#fff",
            main: brown[700],
            light: brown[400],
            dark: brown[800],
          },
          tableBorder: {
            ...yellow,
            contrastText: "#fff",
            main: yellow[700],
            light: yellow[400],
            dark: yellow[800],
          },
        },
      }),
    [mode],
  )

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {props.children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}

export default ToggleColorMode
