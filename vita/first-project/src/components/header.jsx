import React from "react";

function Header() {
    return (
        <header style={{ padding: '10px', color: 'white', textAlign: 'center' }}>
            <nav style={{ display: "flex", justifyContent: "space-around" }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                    <img src="src/assets/logo.svg" />
                    <a href="#Features" style={{ textDecoration: 'none', margin: '0 10px', color: 'black' }}>Features</a>
                    <a href="#integrations" style={{ textDecoration: 'none', margin: '0 10px', color: 'black' }}>Integrations</a>
                    <a href="#learn" style={{ textDecoration: 'none', margin: '0 10px', color: 'black' }}>Learn</a>
                    <a href="#pricing" style={{ textDecoration: 'none', margin: '0 10px', color: 'black' }}>Pricing</a>
                </div>

                <div>
                    <button style={{ textDecoration: 'none', marginTop: '10px', padding: '5px 15px', backgroundColor: '#ffffff00', color: '#0070a0', border: 'none', borderRadius: '5px' }}>
                        Sign Up
                    </button>
                    <button style={{ marginTop: '10px', padding: '5px 15px', backgroundColor: '#0070a0', color: 'white', border: 'none'}}>
                        Book a demo
                    </button>
                </div>
            </nav>
        </header>
    );
}
export default Header;