
const PokerChipStyles = {
    chip: {
        width: '4rem',
        height: '4rem',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '2rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
            transform: 'scale(1.1)',
            boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)',
        }
    },
    chip5: {
        backgroundColor: '#ce5050',
        color: '#fff'
    },
    chip10: {
        backgroundColor: '#5454de',
        color: '#fff'
    },
    chip25: {
        backgroundColor: '#87ea87',
        color: '#fff'
    },
    chip50: {
        backgroundColor: '#ffff00',
        color: '#000'
    },
    chip100: {
        backgroundColor: '#ff00ff',
        color: '#fff'
    }
}

export default PokerChipStyles