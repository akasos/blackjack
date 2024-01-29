import { useState } from "react"

import { Box } from "@mui/material"

import PokerChip from "./pokerChip/PokerChip.tsx"

const App = () => {
  const [totalMoney, setTotalMoney] = useState(1000)

  const handleChipClick = (value: number) => {
    setTotalMoney(totalMoney - value)
  }

  return (
    <>
      <Box>{totalMoney}</Box>
      <Box display="flex" sx={{ border: "1px solid red" }} justifyContent="space-between">
        <Box sx={{ border: "1px solid blue" }}>
          <PokerChip casino="westside" onClick={handleChipClick} value={5} />
        </Box>
        <Box sx={{ border: "1px solid blue" }}>
          <PokerChip casino="westside" onClick={handleChipClick} value={10} />
        </Box>
        <Box sx={{ border: "1px solid blue" }}>
          <PokerChip casino="westside" onClick={handleChipClick} value={25} />
        </Box>
      </Box>
    </>
  )
}

export default App
