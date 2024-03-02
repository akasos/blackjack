import { Box, Paper, Typography, useMediaQuery, useTheme } from "@mui/material"
import { GiClubs, GiDiamonds, GiHearts, GiSpades } from "react-icons/gi"

import playingCardStyles from "./PlayingCardStyles.ts"
import { Rank, Suit } from '../../data/deckOfCards.ts'


interface Props {
  suit: Suit
  rank: Rank
}

const PlayingCard = ({ suit, rank }: Props) => {

  const styles = playingCardStyles(useTheme(), suit)

  const isMobile = useMediaQuery("(max-width:600px)")

  const resolveIcon = (suit: Suit, location: "left" | "center" | "right") => {
    let b: string
    let c: string

    if (location === "left" || location === "right") {
      b = "16px"
      c = "20px"
    } else {
      b = "40px"
      c = "60px"
    }
    switch (suit) {
      case "spades":
        return <GiSpades fontSize={isMobile ? b : c} />
      case "diamonds":
        return <GiDiamonds color="white" fontSize={isMobile ? b : c} />
      case "hearts":
        return <GiHearts color="white" fontSize={isMobile ? b : c} />
      case "clubs":
        return <GiClubs fontSize={isMobile ? b : c} />
    }
  }

  return (
    <Paper elevation={1} sx={styles.playingCard}>
      <Box sx={styles.card}>
        <Box sx={styles.top}>
          <Box sx={styles.valueContainer}>
            <Typography component="span" sx={styles.value} variant="h6">
              {rank}
            </Typography>
            {resolveIcon(suit, "left")}
          </Box>
        </Box>
        <Box sx={styles.middle}>{resolveIcon(suit, "center")}</Box>
        <Box sx={styles.bottom}>
          <Box sx={styles.valueContainer}>
            <Typography component="span" sx={styles.value} variant="h6">
              {rank}
            </Typography>
            {resolveIcon(suit, "right")}
          </Box>
        </Box>
      </Box>
    </Paper>
  )
}

export default PlayingCard
