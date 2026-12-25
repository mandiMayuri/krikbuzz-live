
const mongoose = require("mongoose");

const ballSchema = new mongoose.Schema({
    matchId: {
        type: String,
        required: true
    },
    seq: {
        type: Number,
        required: true
    },
    innings: {
        type: Number,
        default: 1
    },
    over: Number,
    ball: Number,
    runs: Number,
    wicket: {
        type: Boolean,
        default: false
    },
    commentary: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

ballSchema.index({ matchId: 1, seq: 1 }, { unique: true });

module.exports = mongoose.model("Ball", ballSchema);
