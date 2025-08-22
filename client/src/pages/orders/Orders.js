import PrimaryButton from '../../components/primary-button/PrimaryButton'
import HeaderTitle from '../../components/header-title/HeaderTitle'
import useOrders from '../../hooks/useOrders';
import './Orders.scss';

const Orders = ({ onNewOrder }) => {

    const { orders, isLoading } = useOrders();

    if (isLoading) return <p>Loading...</p>;

    return (
        <div className="p-orders">
            <HeaderTitle text="Orders" />
            <p className="p-orders__message">Here you can see your previous orders.</p>

            {orders.map((order, index) => (
                <div className="p-orders__order-container">
                    <h3 className="p-orders__order-title">Order #{index + 1}</h3>
                    {order.items.map(item => (
                        <div className="p-orders__flex-container">
                            <img className="p-orders__img" src={require(`../../assets/images/${item.name.toLowerCase()}.png`)}
                                alt={item.name} />
                            <p className="p-orders__order-description">{item.name} x{item.quantity}</p>

                        </div>

                    ))}
                    <p className="p-orders__order-total">Total: ${order.total}</p>
                </div>
            ))}
          
            <PrimaryButton text="Submit another order" onClick={onNewOrder} />
        </div>
    )
}

export default Orders