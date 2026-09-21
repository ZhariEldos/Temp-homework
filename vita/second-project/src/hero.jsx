import { useState } from 'react'
import './hero.css'

function App() {
	return (
		<>
            <div id="hero">
                <div style={{ paddingRight: "40px", height: "100%" }}>
                    <h1 style={{ lineHeight: "50px" }}>Lessons and insights <br /> <span>from 8 years</span></h1>
                    <p>Where to grow your business as a photographer: site or social media?</p>
                    <button className="signup" style={{ padding: "15px", paddingLeft: "30px", paddingRight: "30px", borderRadius: "5px", marginTop: "10px" }}>Register</button>
                </div>
                <img src="public/man_with_laptop.svg" />
            </div>
        </>
    )
}

export default App