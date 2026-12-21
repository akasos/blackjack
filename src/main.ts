import './style.css'

type Suit = '♠' | '♥' | '♦' | '♣'
interface Card { rank: string; suit: Suit }
type Phase = 'bet' | 'player' | 'done'

const SUITS: Suit[] = ['♠', '♥', '♦', '♣']
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
const DECKS = 6
const START = 1000
const KEY = 'blackjack-bankroll'
const CHIPS = [5, 25, 100, 500]

let shoe: Card[] = []
let player: Card[] = []
let dealer: Card[] = []
let phase: Phase = 'bet'
let bankroll = Number(localStorage.getItem(KEY)) || START
let bet = 0
let lastBet = 0
let doubled = false
let message = 'Place your bet'

function newShoe(): Card[] {
  const cards: Card[] = []
  for (let d = 0; d < DECKS; d++)
    for (const suit of SUITS) for (const rank of RANKS) cards.push({ rank, suit })
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}

function draw(): Card {
  if (shoe.length < 52) shoe = newShoe()
  return shoe.pop() as Card
}

function value(hand: Card[]): number {
  let total = 0
  let aces = 0
  for (const c of hand) {
    if (c.rank === 'A') { aces++; total += 11 }
    else if ('JQK'.includes(c.rank)) total += 10
    else total += Number(c.rank)
  }
  while (total > 21 && aces > 0) { total -= 10; aces-- }
  return total
}

const isBlackjack = (h: Card[]) => h.length === 2 && value(h) === 21

function save() { localStorage.setItem(KEY, String(bankroll)) }

function addChip(amount: number) {
  if (phase !== 'bet' || bet + amount > bankroll) return
  bet += amount
  render()
}

function clearBet() { if (phase === 'bet') { bet = 0; render() } }

function deal() {
  if (phase !== 'bet' || bet <= 0) return
  lastBet = bet
  bankroll -= bet
  player = [draw(), draw()]
  dealer = [draw(), draw()]
  doubled = false
  phase = 'player'
  message = 'Hit, stand or double?'
  if (isBlackjack(player) || isBlackjack(dealer)) finish()
  else render()
}

function hit() {
  if (phase !== 'player') return
  player.push(draw())
  if (value(player) >= 21) stand()
  else render()
}

function stand() {
  if (phase !== 'player') return
  while (value(dealer) < 17) dealer.push(draw())
  finish()
}

function double() {
  if (phase !== 'player' || player.length !== 2 || bankroll < bet) return
  bankroll -= bet
  bet *= 2
  doubled = true
  player.push(draw())
  stand()
}

function finish() {
  const p = value(player)
  const d = value(dealer)
  let payout = 0
  if (isBlackjack(player) && isBlackjack(dealer)) { payout = bet; message = 'Both blackjack — push' }
  else if (isBlackjack(player)) { payout = bet * 2.5; message = 'Blackjack! Pays 3:2' }
  else if (isBlackjack(dealer)) message = 'Dealer has blackjack'
  else if (p > 21) message = 'Bust — you lose'
  else if (d > 21) { payout = bet * 2; message = 'Dealer busts — you win!' }
  else if (p > d) { payout = bet * 2; message = 'You win!' }
  else if (p < d) message = 'Dealer wins'
  else { payout = bet; message = 'Push' }
  bankroll += payout
  if (doubled) message += ' (doubled)'
  phase = 'done'
  save()
  render()
}

function again() {
  if (bankroll <= 0) { bankroll = START; save() }
  bet = Math.min(lastBet, bankroll)
  player = []
  dealer = []
  phase = 'bet'
  message = 'Place your bet'
  render()
}

function cardHtml(c: Card, hidden = false): string {
  if (hidden) return '<div class="card back"></div>'
  const red = c.suit === '♥' || c.suit === '♦' ? ' red' : ''
  return `<div class="card${red}"><span class="tl">${c.rank}<br>${c.suit}</span><span class="mid">${c.suit}</span><span class="br">${c.rank}<br>${c.suit}</span></div>`
}

function render() {
  const hideHole = phase === 'player'
  const dScore = dealer.length ? (hideHole ? '' : value(dealer)) : ''
  const pScore = player.length ? value(player) : ''
  const canDouble = phase === 'player' && player.length === 2 && bankroll >= bet
  const app = document.getElementById('app') as HTMLElement
  app.innerHTML = `
    <main>
      <header><h1>♠ Blackjack ♥</h1><div class="bank">Bankroll: $${bankroll}</div></header>
      <section class="table">
        <div class="hand"><h2>Dealer <span class="score">${dScore}</span></h2>
          <div class="cards">${dealer.map((c, i) => cardHtml(c, hideHole && i === 1)).join('')}</div></div>
        <div class="msg">${message}</div>
        <div class="hand"><h2>You <span class="score">${pScore}</span></h2>
          <div class="cards">${player.map((c) => cardHtml(c)).join('')}</div></div>
        <div class="bet">Bet: $${bet}</div>
      </section>
      <section class="controls">
        ${phase === 'bet' ? `
          <div class="chips">${CHIPS.map((c) => `<button class="chip c${c}" data-chip="${c}" ${bet + c > bankroll ? 'disabled' : ''}>${c}</button>`).join('')}</div>
          <button data-act="clear" ${bet ? '' : 'disabled'}>Clear</button>
          <button class="primary" data-act="deal" ${bet ? '' : 'disabled'}>Deal</button>` : ''}
        ${phase === 'player' ? `
          <button class="primary" data-act="hit">Hit</button>
          <button data-act="stand">Stand</button>
          <button data-act="double" ${canDouble ? '' : 'disabled'}>Double</button>` : ''}
        ${phase === 'done' ? `<button class="primary" data-act="again">${bankroll <= 0 ? 'Reset bankroll' : 'Next hand'}</button>` : ''}
      </section>
    </main>`
  app.querySelectorAll<HTMLButtonElement>('[data-chip]').forEach((b) =>
    b.addEventListener('click', () => addChip(Number(b.dataset.chip))))
  const acts: Record<string, () => void> = { clear: clearBet, deal, hit, stand, double, again }
  app.querySelectorAll<HTMLButtonElement>('[data-act]').forEach((b) =>
    b.addEventListener('click', acts[b.dataset.act as string]))
}

shoe = newShoe()
render()
