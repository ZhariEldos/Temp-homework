import { useState } from 'react'
import './header.css'

function App() {
	return (
		<>
			<div id="header">
				<img src="public/logo.svg" />
				<p>Home</p>
				<p>Service</p>
				<p>Feature</p>
				<p>Product</p>
				<p>Testimonial</p>
				<p>FAQ</p>
				<div className="reglogin">
					<button className="login">Login</button>
					<button className="signup">Sign up</button>
				</div>
			</div>
		</>
	)
}

export default App
