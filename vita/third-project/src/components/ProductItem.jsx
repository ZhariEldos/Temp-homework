
function ProductItem({id, name, price, category, func, isCart})  {
    if (isCart) {
        return (
            <div>
                <h1>{name}</h1>
                <p>{price}</p>
                <p>{category}</p>
                <button onClick={() => func(id)}>Удалить в корзину</button>
            </div>
        );
    }
    else {
        return (
            <div>
                <h1>{name}</h1>
                <p>{price}</p>
                <p>{category}</p>
                <button onClick={() => func(id)}>Добавить в корзину</button>
            </div>
        );
    }
};
export default ProductItem