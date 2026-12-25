
const mongoose = require("mongoose");

const ballSchema = new mongoose.Schema(
    {
        matchId: {
            type: String,
            required: true,
            trim: true,
            index: true
        },

        seq: {
            type: Number,
            required: true,
            min: 1
        },

        innings: {
            type: Number,
            default: 1,
            min: 1,
            max: 2
        },

        over: {
            type: Number,
            required: true,
            min: 0
        },

        ball: {
            type: Number,
            required: true,
            min: 1
        },

        runs: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },

        wicket: {
            type: Boolean,
            default: false
        },

        commentary: {
            type: String,
            trim: true,
            default: ""
        },

        createdAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: false
    }
);

// Prevent duplicate ball sequence numbers in the same match
ballSchema.index(
    { matchId: 1, seq: 1 },
    { unique: true }
);

// Retrieve balls in match sequence order
ballSchema.index(
    { matchId: 1, innings: 1, seq: 1 }
);

const Ball = mongoose.model("Ball", ballSchema);

module.exports = Ball;
