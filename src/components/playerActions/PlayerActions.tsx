import BackHandIcon from "@mui/icons-material/BackHand"
import CallSplitIcon from "@mui/icons-material/CallSplit"
import ClearIcon from "@mui/icons-material/Clear"
import Filter2Icon from "@mui/icons-material/Filter2"
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight"
import SwipeDownIcon from "@mui/icons-material/SwipeDown"
import { Box, Button, Typography } from "@mui/material"

import { Card } from "../../data/deckOfCards.ts"

const faceCards = ["10", "J", "Q", "K", "A"]

const hasBusted = (hand: Card[]): boolean => {
  const sumOfHand = hand.reduce((acc, card) => {
    return faceCards.includes(card.rank) ? acc + 10 : acc + Number(card.rank)
  }, 0)
  return sumOfHand > 21
}

const canDoubleDown = (hand: Card[]): boolean => {
  return hand.length < 3
}
const hasBlackjack = (hand: Card[]): boolean => {
  if (hand.length === 2) {
    const firstCard = hand[0].rank
    const secondCard = hand[1].rank
    if (firstCard === "A" && secondCard !== "A" && faceCards.includes(secondCard)) {
      return true
    } else if (secondCard === "A" && firstCard !== "A" && faceCards.includes(firstCard)) {
      return true
    }
  }
  return false
}

const hasPair = (hand: Card[]): boolean => {
  if (hand.length === 2) {
    const firstCard = hand[0].rank
    const secondCard = hand[1].rank
    return firstCard === secondCard
  }
  return false
}

const hasTwentyOne = (hand: Card[]): boolean => {
  if (hand.length > 2) {
    const sumOfHand = hand.reduce((acc, card) => {
      return faceCards.includes(card.rank) ? acc + 10 : ((acc + card.rank) as unknown as number)
    }, 0)
    return sumOfHand === 21
  }
  return false
}

interface Props {
  isGameInProgress: boolean
  isMinimumBetPlaced: boolean
  onClearBet: () => void
  onDealCards: () => void
  onDoubleDown: () => void
  onHit: () => void
  onSplit: () => void
  onStand: () => void
  playerHand: Card[]
}

function PlayerActions({
  isGameInProgress,
  isMinimumBetPlaced,
  onClearBet,
  onDealCards,
  onDoubleDown,
  onHit,
  onSplit,
  onStand,
  playerHand,
}: Props) {
  if (isGameInProgress) {
    if (hasBlackjack(playerHand)) {
      return (
        <Typography textAlign="center" variant="h4" color="success">
          Blackjack!
        </Typography>
      )
    } else if (hasBusted(playerHand)) {
      return (
        <Typography textAlign="center" variant="h4" color="error">
          Busted!
        </Typography>
      )
    } else {
      return (
        <Box display="flex" justifyContent="center" flexWrap="wrap">
          <Button
            color="error"
            disabled={hasTwentyOne(playerHand)}
            endIcon={<BackHandIcon />}
            onClick={onStand}
            size="large"
            variant="contained"
          >
            STAND
          </Button>
          {hasPair(playerHand) && (
            <Button color="warning" endIcon={<CallSplitIcon />} onClick={onStand} size="large" variant="contained">
              SPLIT
            </Button>
          )}
          {canDoubleDown(playerHand) && (
            <Button color="info" endIcon={<Filter2Icon />} onClick={onDoubleDown} size="large" variant="contained">
              DOUBLE
            </Button>
          )}
          <Button
            color="success"
            disabled={hasTwentyOne(playerHand)}
            endIcon={<SwipeDownIcon />}
            onClick={onHit}
            size="large"
            variant="contained"
          >
            HIT
          </Button>
        </Box>
      )
    }
  } else {
    return (
      <Box display="flex" justifyContent="center">
        <Button color="error" endIcon={<ClearIcon />} onClick={onClearBet} size="large" variant="contained">
          CLEAR
        </Button>
        <Button
          color="success"
          endIcon={<KeyboardArrowRightIcon />}
          disabled={!isMinimumBetPlaced}
          onClick={onDealCards}
          size="large"
          variant="contained"
        >
          DEAL
        </Button>
      </Box>
    )
  }
}

export default PlayerActions
