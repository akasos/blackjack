import { Box, useTheme } from '@mui/material'

import pokerChipStyles from "./PokerChipStyles"
import { ChipDenominations } from '../../types/chipDenominations.ts'

interface Props {
  casino: string
  onClick: (value: ChipDenominations) => void
  value: ChipDenominations
}
function PokerChip({ casino, onClick, value }: Props) {

  const theme = useTheme()
  const styles = pokerChipStyles(theme)

  const chipColor = "chip" + value

  return (
    <Box sx={[styles.chip, styles[chipColor as keyof typeof styles]]} onClick={() => onClick(value)}>
      {value}
    </Box>
  )
}

export default PokerChip
