
const Ball = require("../models/Ball");

const startSimulator = async (broadcastBall) => {
    try {
        // Load previously saved balls
        const existingBalls = await Ball.find({ matchId: "demo" })
            .sort({ seq: 1 })
            .lean();

        let sequence = existingBalls.length > 0
            ? existingBalls[existingBalls.length - 1].seq
            : 0;

        let ballNumber = existingBalls.length;

        let totalRuns = existingBalls.reduce(
            (total, item) => total + item.runs,
            0
        );

        let wickets = existingBalls.filter(
            item => item.wicket
        ).length;

        console.log("Simulator restored from MongoDB");
        console.log(`Current Score: ${totalRuns}/${wickets}`);

        let isProcessing = false;

        const simulateBall = async () => {
            if (isProcessing) return;

            isProcessing = true;

            try {
                const outcomes = [0, 1, 1, 2, 3, 4, 6, 0, 1];

                // Generate wicket
                const isWicket = Math.random() < 0.05;

                const runs = isWicket
                    ? 0
                    : outcomes[Math.floor(Math.random() * outcomes.length)];

                const nextBallNumber = ballNumber + 1;

                const over = Math.floor((nextBallNumber - 1) / 6);
                const ball = ((nextBallNumber - 1) % 6) + 1;

                // Save new ball in MongoDB
                const newBall = await Ball.create({
                    matchId: "demo",
                    seq: sequence + 1,
                    innings: 1,
                    over,
                    ball,
                    runs,
                    wicket: isWicket,
                    commentary: isWicket
                        ? `${over}.${ball} - Wicket`
                        : `${over}.${ball} - ${runs} runs`
                });

                // Update score
                sequence = newBall.seq;
                ballNumber = nextBallNumber;
                totalRuns += runs;

                if (isWicket) {
                    wickets++;
                }

                console.log(
                    `Ball ${sequence}: ${totalRuns}/${wickets}`
                );

                // Broadcast new ball through WebSocket
                if (broadcastBall) {
                    broadcastBall(newBall.toObject());
                }

            } catch (error) {
                console.log("Simulation error:", error.message);
            } finally {
                isProcessing = false;
            }
        };

        // Generate a new delivery every 3 seconds
        setInterval(simulateBall, 3000);

    } catch (error) {
        console.log("Simulator startup failed:", error.message);
        throw error;
    }
};

module.exports = startSimulator;
