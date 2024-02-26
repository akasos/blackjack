import { Avatar, Box, Stack } from '@mui/material'

import { Card } from "../../data/deckOfCards.ts"
import PlayingCard from "../playingCard/PlayingCard.tsx"

interface Props {
  cards: Card[]
}

function DealerHand({ cards }: Props) {
  return (
    <Box display="flex" justifyContent="center" flexDirection="column" sx={{ border: 1 }}>
      <Stack spacing={2}>
        <Box display="flex" justifyContent="center" sx={{ border: 1 }}>
          <Avatar>33</Avatar>
        </Box>
        <Box display="flex" justifyContent="center">
          {cards.map((card, index) => {
            return (
              <Box sx={{ margin: "0 5px" }} key={index}>
                <PlayingCard suit={card.suit} rank={card.rank} />
              </Box>
            )
          })}
        </Box>
      </Stack>
    </Box>
  )
}

export default DealerHand
