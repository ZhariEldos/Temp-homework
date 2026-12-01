import { useState } from 'react'
import ProductItem from './ProductItem.jsx'

export function Cart({proudctCart, addCart})  {
    const items = [];
    for(let i = 0; i < proudctCart.length; i++) {
        items.push(
            <div key={`${proudctCart.id}-${i}`}>
                <ProductItem 
                    id={proudctCart[i].id}
                    name={proudctCart[i].name}
                    price={proudctCart[i].price}
                    category={proudctCart[i].category}
                    func={addCart}
                    isCart={true}/>
            </div>
        );
    };
    return <div>{items}</div>;
};
export default Cart