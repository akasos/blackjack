import { Box } from "@mui/material"

import { ChipDenominations } from "../../types/chipDenominations.ts"
import Level from "../../types/levels.ts"
import PokerChip from "../pokerChip/PokerChip.tsx"

interface Props {
  level: Level
  onClick: (value: ChipDenominations) => void
}

const PlayerChipStack = ({ level, onClick }: Props) => {
  const pokerChips = level.chipDenomination.map((value: number) => {
    return (
      <Box sx={{
        ml: {xs: 1.5, sm: 3},
      }}>
        <PokerChip key={value} casino={level.casino} onClick={onClick} value={value as ChipDenominations} />
      </Box>
    )
  })
  return (
    <Box display="flex" flexWrap="wrap">
      {pokerChips}
    </Box>
  )
}

export default PlayerChipStack
