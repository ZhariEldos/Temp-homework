import React from 'react'
import './App.css'
import Header from './components/header.jsx'
import Main from './pages/main.jsx'
import Cards from './components/cards.jsx'
import Footer from './components/footer.jsx'

function App() {
	return (
		<>
			<div>
				<Header />
				<Main />
				<Cards />
				<Footer />
			</div>
		</>
	)
}

export default App
