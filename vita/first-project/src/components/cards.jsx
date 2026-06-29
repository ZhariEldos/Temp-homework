import React from "react";

function Cards() {
    return (
        <div style={{ backgroundColor: "#f7f9fa", padding: "40px", paddingLeft: "60px", paddingRight: "60px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h2>Get smarter, with our blog.</h2>
                <p style={{ color: "#0070a0" }}>See All Posts</p>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ backgroundColor: "white", width: "32%" }}>
                    <img src="src/assets/foto1.svg" width="100%" />
                    <div style={{ padding: "20px", paddingTop: "5px" }}>
                        <span style={{ backgroundColor: "#e6f7ff", borderRadius: "5px", padding: "2px 20px 2px 20px", color: "#0070a0", fontSize: "14px" }}>Improvements</span>
                        <h3 style={{ marginTop: "5px" }}>Automating Daily Tasks from Your Phone</h3>
                        <p>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
                        <p>April 24, 2022</p>
                    </div>
                </div>
                <div style={{ backgroundColor: "white", width: "32%" }}>
                    <img src="src/assets/foto2.svg" width="100%" />
                    <div style={{ padding: "20px", paddingTop: "0px" }}>
                        <span style={{ backgroundColor: "#e6f7ff", borderRadius: "5px", padding: "2px 20px 2px 20px", color: "#0070a0", fontSize: "14px" }}>Tips & Tricks</span>
                        <h3 style={{ marginTop: "5px" }}>Can You Automate Group Learning?</h3>
                        <p>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
                        <p>April 24, 2022</p>
                    </div>
                </div>
                <div style={{ backgroundColor: "white", width: "32%" }}>
                    <img src="src/assets/foto3.svg" width="100%" />
                    <div style={{ padding: "20px", paddingTop: "0px" }}>
                        <span style={{ backgroundColor: "#e6f7ff", borderRadius: "5px", padding: "2px 20px 2px 20px", color: "#0070a0", fontSize: "14px" }}>News</span>
                        <h3 style={{ marginTop: "5px" }}>Our $3,000,000 B Round Investors</h3>
                        <p>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
                        <p>April 24, 2022</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cards;