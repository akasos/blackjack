export type Suit = 'spades' | 'diamonds' | 'hearts' | 'clubs';
export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';

export interface Card {
  suit: Suit,
  rank: Rank
}

class DeckOfCards {

  suits = ['hearts', 'spades', 'clubs', 'diamonds'];
  ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  cards: Card[]
  cardsCopy: Card[]
  numberOfDecks: number
  constructor(numberOfDecks: number) {
    this.numberOfDecks = numberOfDecks;
    this.cards = [];
    for (let i = 0; i < numberOfDecks; i++) {
      this.suits.forEach(suit => {
        this.ranks.forEach(rank => {
          this.cards.push({
            suit,
            rank
          } as Card);
        });
      });
    }
    this.cardsCopy = JSON.parse(JSON.stringify(this.cards));
  }

  shuffle() {
     this.cards = JSON.parse(JSON.stringify(this.cardsCopy));
     for (let i = this.cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
     }
  }
  drawCard() {
    if(this.cards.length > 15) {
    return this.cards.pop()!;
    }
    else {
      this.shuffle();
      return this.cards.pop()!;
    }
  }
}

export default DeckOfCards