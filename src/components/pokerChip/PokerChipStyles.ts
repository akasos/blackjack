import { Theme } from '@mui/material'

const PokerChipStyles = (theme: Theme) => ({
    chip: {
        borderColor: 'text.primary',
        width: '3.5rem',
        height: '3.5rem',
        border: '2px solid',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '2rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0px 0px 5px 0px rgba(0,0,0,0.75)',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
            transform: 'scale(1.1)',
            boxShadow: '0px 0px 5px 0px rgba(0,0,0,0.75)',
        },
        [theme.breakpoints.down('sm')]: {
            width: '3rem',
            height: '3rem',
            fontSize: '1.5rem'
        }
    },
    chip5: {
        backgroundColor: theme.palette.chip5.main,
        color: '#fff'
    },
    chip10: {
        backgroundColor: theme.palette.chip10.main,
        color: '#fff'
    },
    chip25: {
        backgroundColor: theme.palette.chip25.main,
        color: '#fff'
    },
    chip50: {
        backgroundColor: theme.palette.chip50.main,
        color: '#fff'
    },
    chip100: {
        backgroundColor: theme.palette.chip100.main,
        color: '#fff'
    }
})

export default PokerChipStyles