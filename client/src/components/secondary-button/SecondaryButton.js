import './SecondaryButton.scss';

const SecondaryButton = ({ onClick, icon, disabled }) => {
    return (
        <button className={`c-secondary-button ${disabled ? "c-secondary-button--disabled" : ""}`} disabled={disabled} onClick={onClick}>
            {icon}
        </button>

    )
}

export default SecondaryButton