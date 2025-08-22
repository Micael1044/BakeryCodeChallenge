import useBakeryItems from '../../hooks/useBakeryItems';
import BakeryItem from '../bakery-item/BakeryItem';
import { nanoid } from 'nanoid';
import './BakeryList.scss';



const BakeryList = ({ addedItems, onChange }) => {
    
    const { items, isLoading } = useBakeryItems();

    function handleAddItem(item) {

        const foundElement = addedItems.find(it => it.name === item.name)

        if (foundElement) {
            onChange(addedItems.map(it => (
                it.name === foundElement.name ? { ...it, quantity: it.quantity + 1 } : it
            )))
        }

        else {
            onChange([
                { name: item.name, quantity: 1, price: item.price },
                ...addedItems
            ]);


        }
    }


    function handleRemoveItem(item) {

        if (getItemOrderQuantity(item.name) === 1) {
            onChange(addedItems.filter(it => it.name !== item.name))
        }
        else {
            onChange(addedItems.map(it => (
                it.name === item.name ? { ...it, quantity: it.quantity - 1 } : it
            )))
        }
    }

    function getItemOrderQuantity(name) {
        const foundElement = addedItems.find(item => item.name === name)
        return foundElement ? foundElement.quantity : 0
    }

    if (isLoading) return <p>Loading...</p>;

    return (
        <ul className="c-bakery-list">
            {items.map((item) => (

                <BakeryItem key={nanoid()}

                    onAddItem={() => handleAddItem(item)}
                    onRemoveItem={() => handleRemoveItem(item)}
                    name={item.name}
                    price={item.price}
                    stock={item.stock}
                    quantity={getItemOrderQuantity(item.name)}

                />
            ))}
        </ul>
    )
}

export default BakeryList