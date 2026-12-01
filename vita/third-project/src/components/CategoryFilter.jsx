import { useState } from 'react'
import ProductItem from './ProductItem.jsx'

function CategoryFilter({products, addCart})  {
    const [text, setText] = useState("");
    const items = [];
    items.push(
         <input
             type="text"
             value={text}
             onChange={(e) => setText(e.target.value)}
             placeholder="Название категории"
         />
    )
    for(let key in products) {
        if(text.toLowerCase() == products[key].category.toLowerCase()) {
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
        }
    };
    return <div>{items}</div>;
};
export default CategoryFilter