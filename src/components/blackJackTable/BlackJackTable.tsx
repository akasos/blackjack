import { useEffect, useState } from 'react'

import { Box, useMediaQuery, useTheme } from '@mui/material'

import DeckOfCards, { Card } from '../../data/deckOfCards.ts'
import data from '../../data/levels.ts'
import { ChipDenominations } from '../../types/chipDenominations.ts'
import DealerHand from '../dealerHand/DealerHand.tsx'
import PlayerActions from '../playerActions/PlayerActions.tsx'
import PlayerBet from '../playerBet/PlayerBet.tsx'
import PlayerChipStack from '../playerChipStack/PlayerChipStack.tsx'
import PlayerHand from '../playerHand/PlayerHand.tsx'

// interface FetchPlayerResponse {
//     results:
//
// }

function removeFirstMatchingValue(arr, targetValue) {
  let found = false
  const filteredArray = arr.filter((item) => {
    if (item === targetValue && !found) {
      found = true // Mark the first occurrence as found
      return false // Exclude the first matching value
    }
    return true // Include other values
  })

  return filteredArray
}

interface Player {
  name: string
  totalMoney: number
  level: number
}

const BlackJackTable = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  const [player1, setPlayer1] = useState<Player>({ level: 1, name: "Player 1", totalMoney: 1000 })
  const [isGameInProgress, setIsGameInProgress] = useState<boolean>(false)
  const [playerBet, setPlayerBet] = useState<number[]>([])
  const [playerHand, setPlayerHand] = useState<Card[]>([])
  const [dealerHand, setDealerHand] = useState<Card[]>([])

  const deckOfCards = new DeckOfCards(1)

  useEffect(() => {
    deckOfCards.shuffle()
  }, [deckOfCards])

  const level = data.results[player1.level - 1]

  const handleClearBet = () => {
    setPlayer1({ ...player1, totalMoney: player1.totalMoney + playerBet.reduce((a, b) => a + b, 0) })
    setPlayerBet([])
  }

  const handleDealCards = () => {
    if (playerBet.length > 0) {
      setPlayerHand([deckOfCards.drawCard(), deckOfCards.drawCard()])
      setDealerHand([deckOfCards.drawCard(), deckOfCards.drawCard()])
      setIsGameInProgress(true)
    }
  }

  const handleIncreaseBet = (bet: ChipDenominations) => {
    setPlayer1({ ...player1, totalMoney: player1.totalMoney - bet })
    setPlayerBet([...playerBet, bet])
  }

  const handleDecreaseBet = (bet: ChipDenominations) => {
    setPlayer1({ ...player1, totalMoney: player1.totalMoney + bet })
    setPlayerBet(removeFirstMatchingValue(playerBet, bet))
  }

  const handleDoubleDown = () => {
    setPlayer1({ ...player1, totalMoney: player1.totalMoney - playerBet[0] })
    setPlayerBet([...playerBet, playerBet[0]])
    setPlayerHand([...playerHand, deckOfCards.drawCard()])
  }

  const handleHit = () => {
    setPlayerHand([...playerHand, deckOfCards.drawCard()])
  }

  const handleSplit = () => {
    setPlayerHand([playerHand[0], deckOfCards.drawCard()])
  }

  const handleStand = () => {
    setIsGameInProgress(false)
  }

  return (
    <>
      <Box
        sx={{
          height: 220,
        }}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <DealerHand cards={dealerHand} />
      </Box>
      <Box
        sx={{
          height: 220,
        }}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <PlayerHand cards={playerHand} />
      </Box>
      <Box
        sx={{
          height: { xs: 125, sm: 150 },
        }}
        display="flex"
        alignItems="flex-end"
        justifyContent="center"
      >
        <PlayerBet bet={playerBet} level={level} onClick={handleIncreaseBet} />
      </Box>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{
          height: { xs: 125 },
        }}
      >
        <PlayerActions
          isGameInProgress={isGameInProgress}
          isMinimumBetPlaced={playerBet.length > 0}
          onClearBet={handleClearBet}
          onDealCards={handleDealCards}
          onDoubleDown={handleDealCards}
          onHit={handleHit}
          onSplit={handleSplit}
          onStand={handleStand}
          playerHand={playerHand}
        />
      </Box>
      {/*<Stack*/}
      {/*    sx={(theme) => ({*/}
      {/*      justifyContent: "center",*/}
      {/*      height: "100%",*/}
      {/*      borderTop: 3,*/}
      {/*      borderBottom: 3,*/}
      {/*      borderColor: theme.palette.mode === "dark" ? "table.500" : "table.200",*/}
      {/*      bgcolor: theme.palette.mode === "dark" ? "table.main" : "table.light",*/}
      {/*    })}*/}
      {/*>*/}
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{
          height: { xs: 100, sm: 80 },
        }}
      >
        <PlayerChipStack level={level} onClick={handleIncreaseBet} />
      </Box>
      {/*</Stack>*/}
    </>
  )
}

export default BlackJackTable
