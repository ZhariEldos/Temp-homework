import React from "react";

function Main() {
    return (
        <main style={{ padding: "20px", textAlign: 'center' }}>
            <div style={{ display: 'flex', flexWrap: "wrap", justifyContent: "space-around", alignItems: "center" }}>
                <div style={{ width: "40%", textAlign: "start" }} >
                    <h2>Your everyday tasks, automated.</h2>
                    <p>Whirl lets you design and streamline your everyday tasks and workflows in just a few clicks.</p>
                    <button style={{ marginTop: '10px', padding: '5px 15px', backgroundColor: '#0070a0', color: 'white', border: 'none' }}>
                        Book a demo
                    </button>
                    <a href="#more" style={{ textDecoration: 'none', margin: '0 10px', color: '#0070a0' }}>Learn more &gt;</a>
                </div>
                <img style={{ width: "40%" }} src="src/assets/picture.svg" />
            </div>
            <div>
                <h4>Trusted by 50,000+ companies</h4>
                <div>
                    <img src="src/assets/logofox.svg" />
                </div>
            </div>
        </main>
    );
}

export default Main;