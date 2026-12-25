
const authRoutes = require("./routes/authRoutes");
const matchRoutes = require("./routes/matchRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

const express = require("express");
const cors = require("cors");
const http = require("http");
const WebSocket = require("ws");

require("dotenv").config();

const connectDB = require("./config/db");
const startSimulator = require("./simulator/ballSimulator");

const Ball = require("./models/Ball");

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Backend is running"
    });
});

// WebSocket Server
const wss = new WebSocket.Server({
    noServer: true
});

// Handle WebSocket Upgrade
server.on("upgrade", (request, socket, head) => {
    try {
        const pathname = new URL(
            request.url,
            `http://${request.headers.host}`
        ).pathname;

        if (pathname !== "/ws") {
            socket.destroy();
            return;
        }

        wss.handleUpgrade(request, socket, head, (ws) => {
            wss.emit("connection", ws, request);
        });

    } catch (error) {
        socket.destroy();
    }
});

// WebSocket Connection
wss.on("connection", async (ws, request) => {
    try {
        const url = new URL(
            request.url,
            `http://${request.headers.host}`
        );

        const matchId =
            url.searchParams.get("matchId") || "demo";

        const since = Math.max(
            0,
            Number(url.searchParams.get("since")) || 0
        );

        // Store subscribed match ID
        ws.matchId = matchId;

        // Retrieve missed balls
        const missedBalls = await Ball.find({
            matchId,
            seq: { $gt: since }
        })
        .sort({ seq: 1 })
        .lean();

        if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({
                type: "history",
                matchId,
                balls: missedBalls
            }));
        }

        console.log(`WebSocket connected: ${matchId}`);

        ws.on("close", () => {
            console.log(`WebSocket disconnected: ${matchId}`);
        });

        ws.on("error", (error) => {
            console.log("WebSocket client error:", error.message);
        });

    } catch (error) {
        console.log("WebSocket error:", error.message);

        if (ws.readyState === WebSocket.OPEN) {
            ws.close();
        }
    }
});

// Broadcast New Ball
const broadcastBall = (newBall) => {
    wss.clients.forEach((client) => {
        if (
            client.readyState === WebSocket.OPEN &&
            client.matchId === newBall.matchId
        ) {
            client.send(JSON.stringify({
                type: "ball",
                matchId: newBall.matchId,
                ball: newBall
            }));
        }
    });
};

// Start Backend Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        await startSimulator(broadcastBall);

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log(
            "Server startup failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();
