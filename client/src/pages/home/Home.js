import { useState } from 'react'
import BakeryList from '../../components/bakery-list/BakeryList';
import PrimaryButton from '../../components/primary-button/PrimaryButton';
import HeaderTitle from '../../components/header-title/HeaderTitle';
import useOrders from '../../hooks/useOrders';
import { BASE_URL } from '../../utils/utils';
import './Home.scss';

async function submitOrder(order) {
    const response = await fetch(`${BASE_URL}/order`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(order),

    });
    const data = await response.json();
    return data.error;
}

const Home = ({ onSubmit, onPreviousOrders }) => {

    const [total, setTotal] = useState(0);
    const [addedItems, setAddedItems] = useState([]);
    const [loading, setLoading] = useState(false);

    const { orders } = useOrders();


    async function handleOnSubmit() {
        if (addedItems.length === 0) return;
        setLoading(true);
        const orderList = { items: addedItems, total };
        const error = await submitOrder(orderList);
        setTimeout(() => {
            setLoading(false);
            if (error) {
                alert("Error: " + error)
                return;
            }
            onSubmit();
        }, 1000)
    }

    function handleOnChange(newItems) {
        let t = 0
        newItems.forEach(item => t += item.quantity * item.price)
        setAddedItems(newItems)
        setTotal(Math.round(t * 100) / 100);
    }

    return (
        <div className="p-home">
            <div className="p-home__flex-container">

                <HeaderTitle text="My Order" />
                {orders.length === 0 ? null : <button className="p-home__button" onClick={onPreviousOrders}>Previous orders ({orders.length})</button>}
            </div>

            <BakeryList addedItems={addedItems} onChange={(newItems) => handleOnChange(newItems)} />
            <div className="p-home__flex-container">
                <p className="p-home__total">Total</p>
                <p className="p-home__price">${total}</p>
            </div>
            <PrimaryButton disabled={loading || addedItems.length === 0} text="Order" onClick={handleOnSubmit} />
        </div>
    )
}

export default Home