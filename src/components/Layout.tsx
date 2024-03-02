import { ReactNode, useContext } from "react"

import Brightness4Icon from "@mui/icons-material/Brightness4"
import Brightness7Icon from "@mui/icons-material/Brightness7"
import { Box, IconButton, useTheme } from "@mui/material"

import { ColorModeContext } from "./ToggleColorMode.tsx"

interface Props {
  children: ReactNode
}

const Layout = (props: Props) => {

  const theme = useTheme()
  const colorMode = useContext(ColorModeContext)

  return (
    <>
      <Box display="flex" justifyContent="flex-end" alignItems="center" p={2}>
        <IconButton onClick={colorMode.toggleColorMode} color="inherit">
          {theme.palette.mode === "dark" ? <Brightness4Icon /> : <Brightness7Icon />}
        </IconButton>
      </Box>
      {props.children}
    </>
  )
}

export default Layout
