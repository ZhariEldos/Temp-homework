import React from "react";

function Footer() {
    return (
        <footer style={{ backgroundColor: 'white', padding: '40px 100px 40px 100px', color: 'black', textAlign: 'center', marginTop: '20px' }}>
            <div style={{display: "grid", gridTemplateColumns: "40% 20% 20% 20%"}}>
                    <div style={{ textAlign: "start" }}>
                        <img src="src/assets/logo.svg" />
                        <p>Built by <span>Nikolai Bain</span></p>
                        <p>Powered by <span>Webflow</span></p>
                    </div>
                    <div style={{ textAlign: "start" }}>
                        <p>Info</p>
                        <div style={{ color: "gray" }}>
                            <p>Features</p>
                            <p>Pricing</p>
                            <p>Blog</p>
                            <p>Support</p>
                            <p>Terms & Conditions</p>
                            <p>Privacy Policy</p>
                        </div>
                    </div>
                    <div style={{ textAlign: "start" }}>
                        <p>Admin</p>
                        <div style={{ color: "gray" }}>
                        <p>Features</p>
                        <p>Pricing</p>
                        <p>Blog</p>
                        <p>Support</p>
                        <p>Terms & Conditions</p>
                        <p>Privacy Policy</p>
                        </div>
                    </div>
                    <div style={{ textAlign: "start" }}>
                        <p>Newsletter</p>
                        <p>Sign up for the latest news, company insights, and Whirl updates.</p>
                        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid gray" }}>
                            <input placeholder="Your email" style={{ width: "90%", borderWidth: "0px 0px 0px 0px", padding: "10px 10px 10px 10px", marginTop: "10px" }}></input>
                            <img src="src/assets/arrow.svg"/>
                        </div>
                    </div>
            </div>
        </footer>
    );
}

export default Footer;