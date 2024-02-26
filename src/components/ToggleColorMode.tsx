import { createContext, ReactNode, useMemo, useState } from "react"

import { CssBaseline, useMediaQuery } from "@mui/material"
import { blueGrey, brown, teal, yellow } from "@mui/material/colors"
import { createTheme } from "@mui/material/styles"
import ThemeProvider from "@mui/material/styles/ThemeProvider"

export const ColorModeContext = createContext({ toggleColorMode: () => {} })

const ToggleColorMode = (props: { children: ReactNode }) => {
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)")

  const [mode, setMode] = useState<"light" | "dark">(prefersDarkMode ? "light" : "light")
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
          primary: teal,
          secondary: blueGrey,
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

  console.log(theme)

  return (
    <ColorModeContext.Provider value={colorMode}>
      <CssBaseline />
      <ThemeProvider theme={theme}>{props.children}</ThemeProvider>
    </ColorModeContext.Provider>
  )
}

export default ToggleColorMode
