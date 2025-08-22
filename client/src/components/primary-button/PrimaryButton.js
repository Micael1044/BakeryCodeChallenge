import './PrimaryButton.scss';


const PrimaryButton = ({text, onClick, disabled}) => {
    return (
        <button className={`c-primary-button ${disabled ? "c-primary-button--disabled" : ""}`} disabled={disabled} onClick={onClick}>
            {text}
        </button>
    )
}

export default PrimaryButton