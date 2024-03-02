import React from "react"

import ReactDOM from "react-dom/client"

import "./index.css"
import "@fontsource/roboto/300.css"
import "@fontsource/roboto/400.css"
import "@fontsource/roboto/500.css"
import "@fontsource/roboto/700.css"
import BlackJackTable from "./components/blackJackTable/BlackJackTable.tsx"
import Layout from "./components/Layout.tsx"
import ToggleColorMode from "./components/ToggleColorMode.tsx"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ToggleColorMode>
      <Layout>
        <BlackJackTable />
      </Layout>
    </ToggleColorMode>
  </React.StrictMode>,
)
