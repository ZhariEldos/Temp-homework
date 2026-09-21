import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './header.jsx'
import Hero from './hero.jsx'
import Content1 from './content1.jsx'
import Content2 from './content2.jsx'
import Footer from './footer.jsx'

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<Header />
		<Hero />
		<Content1 />
		<Content2 />
		<Footer />
	</StrictMode>,
)
