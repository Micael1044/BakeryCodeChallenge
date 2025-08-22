import PrimaryButton from '../../components/primary-button/PrimaryButton'
import HeaderTitle from '../../components/header-title/HeaderTitle'
import fireworks from '../../assets/images/fireworks.png'
import './Success.scss';

const Sucess = ({ onNewOrder }) => {

    
    return (
        <div className="p-success">
            <HeaderTitle text="Order received" />

         
            <div className="p-success__flex-container">
                <div className="p-success__img-container">
                    <img className="p-success__img" src={fireworks} alt="Fireworks" />
                </div>
                <h3 className="p-success__title">Thank you!</h3>
                <p className="p-success__message">We have successfully received your order.</p>
            </div>
            <PrimaryButton text="Submit another order" onClick={onNewOrder} />
        </div>
    )
}

export default Sucess