
const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");
const User = require("../models/User");
const Ball = require("../models/Ball");

// ======================================
// 1. ADMIN DASHBOARD
// ======================================

router.get("/dashboard", protect, adminOnly, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();

        const totalBalls = await Ball.countDocuments();

        const totalRuns = await Ball.aggregate([
            {
                $group: {
                    _id: null,
                    runs: { $sum: "$runs" }
                }
            }
        ]);

        const totalWickets = await Ball.countDocuments({
            wicket: true
        });

        res.status(200).json({
            message: "Admin dashboard data fetched successfully",
            dashboard: {
                totalUsers,
                totalBalls,
                totalRuns: totalRuns[0]?.runs || 0,
                totalWickets
            }
        });

    } catch (error) {
        console.error("Dashboard error:", error.message);

        res.status(500).json({
            message: "Unable to fetch admin dashboard"
        });
    }
});

// ======================================
// 2. VIEW ALL USERS
// ======================================

router.get("/users", protect, adminOnly, async (req, res) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Users fetched successfully",
            totalUsers: users.length,
            users
        });

    } catch (error) {
        console.error("Fetch users error:", error.message);

        res.status(500).json({
            message: "Unable to fetch users"
        });
    }
});

// ======================================
// 3. DELETE USER
// ======================================

router.delete("/users/:id", protect, adminOnly, async (req, res) => {
    try {
        const userId = req.params.id;

        // Validate MongoDB ID
        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        // Prevent deleting own account
        if (userId === String(req.user.id)) {
            return res.status(400).json({
                message: "You cannot delete your own account"
            });
        }

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Protect the last admin
        if (user.role === "admin") {
            const adminCount = await User.countDocuments({
                role: "admin"
            });

            if (adminCount <= 1) {
                return res.status(400).json({
                    message: "Cannot delete the last admin account"
                });
            }
        }

        // Delete user
        await User.findByIdAndDelete(userId);

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.error("Delete user error:", error.message);

        res.status(500).json({
            message: "Unable to delete user"
        });
    }
});

module.exports = router;
