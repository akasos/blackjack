import { Box } from "@mui/material"

import { Card } from "../../data/deckOfCards.ts"
import PlayingCard from "../playingCard/PlayingCard.tsx"

interface Props {
  cards: Card[]
}

function PlayerHand({cards}: Props) {

  return (
    <Box display="flex" justifyContent="center">
        {cards.map((card, index) => {
            return (
                <Box sx={{ margin: "0 5px" }} key={index}>
                    <PlayingCard suit={card.suit} rank={card.rank} />
                </Box>
            )
        })}
    </Box>
  )
}

export default PlayerHand
