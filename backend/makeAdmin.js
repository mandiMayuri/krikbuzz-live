
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./models/User");

async function makeAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const result = await User.updateOne(
            { email: "mayuri.test@example.com" },
            { $set: { role: "admin" } }
        );

        console.log("Update result:", result);

        const user = await User.findOne({
            email: "mayuri.test@example.com"
        }).select("-password");

        console.log("Updated user:", user);

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

makeAdmin();
