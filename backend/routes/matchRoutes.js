
const express = require("express");
const router = express.Router();

const Ball = require("../models/Ball");

// Demo match information
const demoMatch = {
    id: "demo",
    team1: "India",
    team2: "Australia",
    status: "LIVE"
};

// Get all matches
router.get("/", (req, res) => {
    res.json([demoMatch]);
});

// Get live match
router.get("/live", async (req, res) => {
    try {
        const balls = await Ball.find({
            matchId: "demo"
        })
        .sort({ seq: 1 })
        .lean();

        const totalRuns = balls.reduce(
            (sum, ball) => sum + Number(ball.runs || 0),
            0
        );

        const wickets = balls.filter(
            ball => ball.isWicket === true
        ).length;

        const lastBall = balls[balls.length - 1];

        res.json({
            status: "success",
            match: {
                ...demoMatch,
                score: `${totalRuns}/${wickets}`,
                totalDeliveries: balls.length,
                lastBall: lastBall || null
            }
        });

    } catch (error) {
        console.error("Live match error:", error);

        res.status(500).json({
            message: "Unable to fetch live match"
        });
    }
});

// Get match balls
router.get("/:id/balls", async (req, res) => {
    try {
        const matchId = req.params.id;
        const since = Math.max(
            0,
            Number(req.query.since) || 0
        );

        const balls = await Ball.find({
            matchId,
            seq: { $gt: since }
        })
        .sort({ seq: 1 })
        .lean();

        res.json({
            status: "success",
            matchId,
            balls
        });

    } catch (error) {
        console.error("Fetch balls error:", error);

        res.status(500).json({
            message: "Unable to fetch balls"
        });
    }
});

// Get match summary for AI and frontend
router.get("/:id/summary", async (req, res) => {
    try {
        const matchId = req.params.id;

        const balls = await Ball.find({ matchId })
            .sort({ seq: 1 })
            .lean();

        if (balls.length === 0) {
            return res.status(404).json({
                message: "No match data available"
            });
        }

        const totalRuns = balls.reduce(
            (sum, ball) => sum + Number(ball.runs || 0),
            0
        );

        const wickets = balls.filter(
            ball => ball.isWicket === true
        ).length;

        res.json({
            status: "success",
            match: {
                id: matchId,
                team1: "India",
                team2: "Australia",
                score: `${totalRuns}/${wickets}`,
                totalDeliveries: balls.length,
                recentBalls: balls.slice(-6)
            }
        });

    } catch (error) {
        console.error("Summary error:", error);

        res.status(500).json({
            message: "Unable to fetch match summary"
        });
    }
});

module.exports = router;
