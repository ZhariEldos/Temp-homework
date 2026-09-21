import { useState } from 'react'
import './content1.css'

function App() {
	return (
		<>
            <div id="content1">
                <img src="public/pic1.svg" />
                <div>
                    <h1 style={{ lineHeight: "50px" }}>The unseen of spending three years at Pixelgrade</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
                    <button class="signup" style={{ padding: "15px", paddingLeft: "30px", paddingRight: "30px", borderRadius: "5px", marginTop: "10px" }}>Learn More</button>
                </div>
            </div>
        </>
    )
}

export default App