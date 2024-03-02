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
    return (
      <Box
        sx={{
          marginLeft: index === 0 ? "0px" : "-25`px",
        }}
        key={index}
      >
        <PokerChip key={index} casino={level.casino} onClick={onClick} value={value as ChipDenominations} />
      </Box>
    )
  })

  return (
    <Box>
      <Box display="flex" flexWrap="wrap">
        {pokerChips}
      </Box>
      {bet.length >= 1 && (
        <Typography color="white" variant="h6" component="p" textAlign="center">
          {bet.reduce((a, b) => a + b, 0)}
        </Typography>
      )}
    </Box>
  )
}

export default PlayerBet
