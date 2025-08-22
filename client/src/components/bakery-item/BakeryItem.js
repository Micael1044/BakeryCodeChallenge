import SecondaryButton from "../secondary-button/SecondaryButton";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'
import './BakeryItem.scss';

const BakeryItem = ({ name, stock, price, onAddItem, onRemoveItem, quantity }) => {

    return (
        <li className={`c-bakery-item ${stock === 0 ? "c-bakery-item--disabled" : ""}`}>
            <div className="c-bakery-item__flex-container">

                <div className="c-bakery-item__img-container">
                    <img
                        className="c-bakery-item__img"
                        src={require(`../../assets/images/${name.toLowerCase()}.png`)}
                        alt={name} />
                </div>
                <div>
                    <h4 className="c-bakery-item__item-name">
                        {name}
                    </h4>
                    <p className="c-bakery-item__item-price">
                        ${price}
                    </p>
                    <p className={`c-bakery-item__item-stock ${stock === 0 ? "c-bakery-item__item-stock--disabled" : ""}`} >
                        {stock === 0 ? "Out of stock" : "In stock: " + stock}
                    </p>
                </div>
            </div>

            <div className="c-bakery-item__flex-container">
                <p className="c-bakery-item__quantity">
                    {quantity}
                </p>
                <SecondaryButton icon={<FontAwesomeIcon icon={faMinus} />} disabled={quantity === 0 || stock === 0} onClick={onRemoveItem} />
                <SecondaryButton icon={<FontAwesomeIcon icon={faPlus} />} disabled={quantity >= stock || stock === 0} onClick={onAddItem} />
            </div>
        </li>
    )
}

export default BakeryItem