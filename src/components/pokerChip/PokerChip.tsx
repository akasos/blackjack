import { Box } from "@mui/material"

import styles from "./PokerChipStyles"

interface Props {
  casino: string
  onClick: (value: number) => void
  value: 5 | 10 | 25 | 50 | 100 | 500 | 1000 | 5000 | 10000
}
function PokerChip({ casino, onClick, value }: Props) {
  const chipColor = "chip" + value

  return (
    <Box sx={[styles.chip, styles[chipColor as keyof typeof styles]]} onClick={() => onClick(value)}>
      {value}
    </Box>
  )
}

export default PokerChip
