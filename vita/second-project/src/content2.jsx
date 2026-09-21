import { useState } from 'react'
import './content2.css'

function App() {
	return (
		<>
        
            <center id="center2">
                <h2>Caring is the new marketing</h2>
                <p style={{ fontSize: "16px" }}>The Nexcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.​</p>
            </center>
            <div id="content2">
                <div class="conteiner2">
                    <div class="panel">
                        <center>
                            <p>Creating Streamlined Safeguarding Processes with OneRen</p>
                            <span class="login rm1">Read more <img src="public/arrow.svg"/></span>
                        </center>
                    </div>
                    <div style={{ width: "80%" }}><img src="public/pic2.svg" style={{ width: "100%" }} /></div>
                </div>
                <div class="conteiner2">
                    <div class="panel">
                        <center>
                            <p>What are your safeguarding responsibilities and how can you manage them?</p>
                            <span class="login rm1">Read more <img src="public/arrow.svg"/></span>
                        </center>
                    </div>
                    <div style={{ width: "80%" }}><img src="public/pic3.svg" style={{ width: "100%" }} /></div>
                </div>
                <div class="conteiner2">
                    <div class="panel">
                        <center>
                            <p>Revamping the Membership Model with Triathlon Australia</p>
                            <span class="login rm1">Read more <img src="public/arrow.svg"/></span>
                        </center>
                    </div>
                    <div style={{ width: "80%" }}><img src="public/pic4.svg" style={{ width: "100%" }} /></div>
                </div>
            </div>
        </>
    )
}

export default App