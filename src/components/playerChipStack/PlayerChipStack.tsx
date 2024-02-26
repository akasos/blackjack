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
    return <PokerChip key={value} casino={level.casino} onClick={onClick} value={value as ChipDenominations} />
  })
  return (
    <Box
      display="flex"
      justifyContent="center"
    >
      {pokerChips}
    </Box>
  )
}

export default PlayerChipStack
