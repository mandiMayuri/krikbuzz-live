
import React, { useEffect, useState } from "react";

function Home() {
    const [user, setUser] = useState(null);
    const [balls, setBalls] = useState([]);

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
    };

    // Fetch logged-in user profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    window.location.href = "/login";
                    return;
                }

                const response = await fetch(
                    "http://localhost:5000/api/users/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setUser(data.user);
                } else {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/login";
                }

            } catch (error) {
                console.log("Profile error:", error);
            }
        };

        fetchProfile();
    }, []);

    // Live cricket updates
    useEffect(() => {
        const ws = new WebSocket(
            "ws://localhost:5000/ws?matchId=demo"
        );

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);

            if (data.type === "history") {
                setBalls(data.balls || []);
            }

            if (data.type === "ball") {
                setBalls((prev) => [...prev, data.ball]);
            }
        };

        ws.onerror = () => {
            console.log("WebSocket connection error");
        };

        return () => {
            ws.close();
        };
    }, []);

    // Calculate score from ball records
    const totalRuns = balls.reduce(
        (sum, ball) => sum + (Number(ball.runs) || 0),
        0
    );

    const totalWickets = balls.reduce(
        (sum, ball) =>
            sum + (ball.isWicket ? 1 : 0),
        0
    );

    return (
        <div style={{
            padding: "20px",
            fontFamily: "Arial"
        }}>

            <header style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <h1>🏏 Krikbuzz Live</h1>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </header>

            <hr />

            {user && (
                <div>
                    <h3>Welcome, {user.name}!</h3>
                    <p>Email: {user.email}</p>
                </div>
            )}

            <h2>Live Cricket Match</h2>

            <h3>🇮🇳 India vs Australia 🇦🇺</h3>

            <p>1st Innings | Demo Match</p>

            <h1>
                {totalRuns}/{totalWickets}
            </h1>

            <h3>
                Total Deliveries: {balls.length}
            </h3>

            <hr />

            <h2>🏏 Ball by Ball</h2>

            {balls.length === 0 ? (
                <p>Waiting for live updates...</p>
            ) : (
                [...balls].reverse().map((ball, index) => (
                    <p key={ball._id || ball.seq || index}>
                        {ball.over}.{ball.ballNumber} -
                        {" "}{ball.runs} Runs
                    </p>
                ))
            )}

        </div>
    );
}

export default Home;
