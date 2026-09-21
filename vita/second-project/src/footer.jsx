import { useState } from 'react'
import './footer.css'

function App() {
	return (
		<>
            <div id="Footer">
                <center>
                    <center id="Footer2">
                        <h1>Pellentesque suscipit fringilla libero eu.</h1>
                        <button class="signup" id="getdemo">Get a demo <img src="public/arrowW.svg" /></button>
                    </center>
                </center>
                <div id="contentFooter">
                    <div id="firstColumn" class="column">
                        <img src="public/logoWhite.svg" />
                        <p>Copyright © 2020 Nexcent ltd.</p>
                        <p>All rights reserved.</p>
                        <div id="socialMedia">
                            <img src="public/socInst.svg" />
                            <img src="public/socWeb.svg" />
                            <img src="public/socTwi.svg" />
                            <img src="public/socYou.svg" />
                        </div>
                    </div>
                    <div id="secondColumn" class="column">
                        <h3>Company</h3>
                        <p>About us</p>
                        <p>Blog</p>
                        <p>Contact us</p>
                        <p>Pricing</p>
                        <p>Testimonials</p>
                    </div>
                    <div id="thirdColumn" class="column">
                        <h3>Support</h3>
                        <p>Help center</p>
                        <p>Terms of service</p>
                        <p>Legal</p>
                        <p>Privacy policy</p>
                        <p>Status</p>
                    </div>
                    <div id="fourthColumn" class="column">
                        <h3>Stay up to date</h3>
                        <div id="input">
                            <input id="input2" placeholder="Your email address"></input>
                            <img src="public/send.svg" />
                        </div>
                    </div>
                </div>
            </div>
		</>
	)
}

export default App
