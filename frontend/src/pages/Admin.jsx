
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Admin() {
    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/admin/dashboard`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    setError(data.message || "Unable to load dashboard");
                    return;
                }

                setStats(data.dashboard);

            } catch (err) {
                setError("Cannot connect to server");
            }
        };

        fetchDashboard();
    }, []);

    return (
        <div style={{ padding: "30px" }}>
            <h1>🏏 Krikbuzz Admin Dashboard</h1>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {stats ? (
                <div>
                    <h3>Total Users: {stats.totalUsers}</h3>
                    <h3>Total Balls: {stats.totalBalls}</h3>
                    <h3>Total Runs: {stats.totalRuns}</h3>
                    <h3>Total Wickets: {stats.totalWickets}</h3>
                </div>
            ) : (
                !error && <p>Loading dashboard...</p>
            )}

            <hr />

            <Link to="/admin/users">
                <button>View All Users</button>
            </Link>

            <br /><br />

            <Link to="/">
                <button>Back to Home</button>
            </Link>
        </div>
    );
}

export default Admin;
