// const variables = {
//     playingCardBorderMarginLeftRight: '6px',
//     playingCardBorderMarginTopBottom: '7px',
// };

// card: {
//     height: '11rem',
//         width: '7rem',
//         marginLeft: variables.playingCardBorderMarginLeftRight,
//         marginRight: variables.playingCardBorderMarginLeftRight,
//         marginTop: variables.playingCardBorderMarginTopBottom,
//         marginBottom: variables.playingCardBorderMarginTopBottom,
//     // additional styles specific to 'card' key if needed
// },

// .playingCard {
//     --playing-card-border-margin-left-right: 6px;
//     --playing-card-border-margin-top-bottom: 7px;
//
// &__valueUpperLeft,
// &__valueLowerRight,
// &__valueUpperRight,
// &__valueLowerLeft,
// &__suitUpperLeft,
// &__suitUpperRight,
// &__suitLowerRight,
// &__suitLowerLeft,
// &__suitCenter {
//         position: absolute;
//         font-size: 2.8em;
//         display: inline-block;
//         width: 60px;
//         height: 50px;
//         line-height: 50px;
//         text-align: center;
//     }
//
// &__valueUpperLeft {
//         top: var(--playing-card-border-margin-top-bottom);
//         left: var(--playing-card-border-margin-left-right);
//     }
//
// &__valueUpperRight {
//         top: var(--playing-card-border-margin-top-bottom);
//         right: var(--playing-card-border-margin-left-right);
//     }
//
// &__valueLowerRight,
// &__valueLowerLeft,
// &__suitLowerLeft,
// &__suitLowerRight {
//         -moz-transform: rotate(-180deg); /* Gecko */
//         -o-transform: rotate(-180deg); /* Opera */
//         -webkit-transform: rotate(-180deg); /* Webkit */
//         transform: rotate(-180deg);
//     }
//
// &__valueLowerRight {
//         bottom: var(--playing-card-border-margin-top-bottom);
//         right: var(--playing-card-border-margin-left-right);
//     }
//
// &__valueLowerLeft {
//         bottom: var(--playing-card-border-margin-top-bottom);
//         left: var(--playing-card-border-margin-left-right);
//     }
//
// &__suitLowerRight {
//         bottom: 45;
//         right: var(--playing-card-border-margin-left-right);
//     }
//
// &__suitLowerLeft {
//         bottom: 45;
//         left: var(--playing-card-border-margin-left-right);
//     }
//
// &__suitUpperLeft {
//         top: 45;
//         left: var(--playing-card-border-margin-left-right);
//     }
//
// &__suitUpperRight {
//         top: 45;
//         right: var(--playing-card-border-margin-left-right);
//     }
//
// &__suitCenter {
//         font-size: 10em;
//         display: flex;
//         width: 100%;
//         height: 100%;
//         justify-content: center;
//         align-items: center;
//     }
// }

import { Theme } from "@mui/material"

import { Suit } from "../../data/deckOfCards.ts"

const sharedStyles = {
  display: "flex",
  flex: 1,
  flexDirection: "column",
}

const PlayingCardStyles = (theme: Theme, suit: Suit) => ({
    playingCard: {
        display: "flex",
        height: '13rem',
        width: "9rem",
        [theme.breakpoints.down('sm')]: {
            height: '9rem',
            width: "6rem",
        }
    },
    card: {
        border: "2px solid #b2aeae",
        borderRadius: "5px",
        margin: "5px",
        ...sharedStyles,
    },
    top: {
        alignItems: "flex-start",
        ...sharedStyles,
    },
    middle: {
        alignItems: "center",
        display: "flex",
        justifyContent: "center",
        flex: 1,
    },
    bottom: {
        alignItems: "flex-end",
        ...sharedStyles,
    },
    valueContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
    value: {
        color: suit === "hearts" || suit === "diamonds" ? "red" : theme.palette.mode === "dark" ? "white" : "black",
        [theme.breakpoints.down('sm')]: {
            fontSize: "16px"
        }
    }
})

export default PlayingCardStyles