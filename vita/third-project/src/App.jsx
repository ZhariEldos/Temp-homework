import { useState } from 'react'
import './App.css'
import ProductList from './components/ProductList.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import Cart from './components/Cart.jsx'

function App() {
  const productsData = [
	{ id: 1, name: 'Книга', price: 500, category: 'Книги' },
	{ id: 2, name: 'Футболка', price: 1500, category: 'Одежда' },
	{ id: 3, name: 'Наушники', price: 3000, category: 'Электроника' },
	{ id: 4, name: 'Штаны', price: 2000, category: 'Одежда' },
	{ id: 5, name: 'Телефон', price: 25000, category: 'Электроника' },
  ];
	const [proudctCart, setCart] = useState([]);
	function addProduct(newProduct) {
		const foundProduct = productsData.find((item) => item.id === newProduct);
 		if (!foundProduct) return;
		setCart((prevProduct) => [...prevProduct, foundProduct]);
	};
	function deleteProduct(newProduct) {
		const foundProduct = productsData.find((item) => item.id === newProduct);
 		if (!foundProduct) return;
		setCart((prevProduct) => prevProduct.filter((item) => item.id != foundProduct.id));
	};

  return (
	<>
		<div style={{display: "grid", gridTemplateColumns: "repeat(3, 33%)"}}>
			<ProductList products={productsData} addCart={addProduct}/>
			<CategoryFilter products={productsData} addCart={addProduct}/>
			<Cart proudctCart={proudctCart} addCart={deleteProduct}/>
		</div>
	</>
  )
}

export default App
