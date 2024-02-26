import { ReactNode, useContext } from "react"

import Brightness4Icon from "@mui/icons-material/Brightness4"
import Brightness7Icon from "@mui/icons-material/Brightness7"
import { Box, IconButton, styled, useTheme } from "@mui/material"

import { ColorModeContext } from "./ToggleColorMode.tsx"

interface Props {
  children: ReactNode
}

const Root = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateRows: "auto 2fr 2fr 1fr 1fr 1fr",
  gridTemplateColumns: "1fr",
  backgroundColor: theme.palette.primary.main, /* Set the background color to green */
  height: "100vh",
  alignItems: "center",
}))

const Layout = (props: Props) => {

  const theme = useTheme()

  const colorMode = useContext(ColorModeContext)

  return (
    <Root>
      <Box display="flex" justifyContent="end">
        <IconButton sx={{ mr: 1 }} onClick={colorMode.toggleColorMode} color="inherit">
          {theme.palette.mode === "dark" ? <Brightness4Icon /> :  <Brightness7Icon />}
        </IconButton>
      </Box>
      {props.children}
    </Root>
  )
}

export default Layout
