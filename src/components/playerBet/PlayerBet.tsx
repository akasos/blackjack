import { Box, Typography } from "@mui/material"

import { ChipDenominations } from "../../types/chipDenominations.ts"
import Level from "../../types/levels.ts"
import PokerChip from "../pokerChip/PokerChip.tsx"

interface Props {
  bet: number[]
  level: Level
  onClick: (value: ChipDenominations) => void
}

function PlayerBet({ bet, level, onClick }: Props) {

  const pokerChips = bet.map((value: number, index) => {
    return <PokerChip key={index} casino={level.casino} onClick={onClick} value={value as ChipDenominations} />
  })

  return (
    <Box display="flex" alignItems="center" flexDirection="column">
      <Box display="flex">
      {pokerChips}
      </Box>
      <Typography color="white" marginTop="32px" variant="h6" component="p">
        {bet.reduce((a, b) => a + b, 0)}
      </Typography>
    </Box>
  )
}

export default PlayerBet
