import { Box, Fade } from "@mui/material"

import { Card } from "../../data/deckOfCards.ts"
import CardCountTooltip from "../cardCountTooltip/CardCountTooltip.tsx"
import PlayingCard from "../playingCard/PlayingCard.tsx"

const total = (cards: Card[]) => {
  return cards.reduce((acc, card) => {
    if (card.rank === "A") {
      return acc + 11
    } else if (card.rank === "K" || card.rank === "Q" || card.rank === "J") {
      return acc + 10
    } else {
      return acc + parseInt(card.rank)
    }
  }, 0)
}

interface Props {
  cards: Card[]
}

function DealerHand({ cards }: Props) {
  return (
    <CardCountTooltip
      TransitionComponent={Fade}
      TransitionProps={{ timeout: 400 }}
      arrow
      open={cards.length > 1}
      placement="top"
      title={total(cards)}
    >
      <Box display="flex" justifyContent="center">
        {cards.map((card, index) => {
          return (
              <Box
                  sx={{
                    marginLeft: index === 0 ? "0px" : "-50px",
                  }}
                  key={index}
              >
              <PlayingCard suit={card.suit} rank={card.rank} />
            </Box>
          )
        })}
      </Box>
    </CardCountTooltip>
  )
}

export default DealerHand
