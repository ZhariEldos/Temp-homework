import { useState } from 'react'
import ProductItem from './ProductItem.jsx'

function ProductList({products, addCart})  {
    const items = [];
    for(let key in products) {
        items.push(
            <div>
                <ProductItem
                    id={products[key].id}
                    name={products[key].name}
                    price={products[key].price}
                    category={products[key].category}
                    func={addCart}
                    isCart={false}/>
            </div>
        );
    };
    return <div>{items}</div>;
};
export default ProductList