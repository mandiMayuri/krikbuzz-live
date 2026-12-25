
const express = require("express");
const router = express.Router();

const Ball = require("../models/Ball");

// Get all matches
router.get("/", (req, res) => {
    res.json([
        {
            id: "demo",
            team1: "India",
            team2: "Australia",
            status: "LIVE"
        }
    ]);
});

// Get live match
router.get("/live", (req, res) => {
    res.json({
        status: "success",
        match: {
            id: "demo",
            team1: "India",
            team2: "Australia",
            score: "179/7",
            overs: "13.3",
            status: "LIVE"
        }
    });
});

// Get match balls
router.get("/:id/balls", async (req, res) => {
    try {
        const matchId = req.params.id;
        const since = Number(req.query.since) || 0;

        const balls = await Ball.find({
            matchId: matchId,
            seq: { $gt: since }
        })
        .sort({ seq: 1 })
        .lean();

        res.json({ balls });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch balls"
        });
    }
});

module.exports = router;
