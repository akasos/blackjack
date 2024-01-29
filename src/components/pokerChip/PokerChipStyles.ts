
const PokerChipStyles = {
    chip: {
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '2.5rem',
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
        backgroundColor: '#ff0000',
        color: '#fff'
    },
    chip10: {
        backgroundColor: '#0000ff',
        color: '#fff'
    },
    chip25: {
        backgroundColor: '#00ff00',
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