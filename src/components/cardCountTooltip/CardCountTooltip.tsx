import { styled, Tooltip, tooltipClasses, TooltipProps } from '@mui/material'

const CardCountTooltip = styled(({ className, ...props }: TooltipProps) => (
    <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.palette.secondary[50],
        color: 'rgba(0, 0, 0, 0.87)',
        boxShadow: theme.shadows[1],
        borderRadius: "50%",
        fontSize: 16,
        width: 40,
        height: 40
    },
    [`& .${tooltipClasses.arrow}`]: {
        color: theme.palette.secondary[900],
        "&:before": {
            borderColor: theme.palette.warning.main,
        }
    }
}));

export default CardCountTooltip