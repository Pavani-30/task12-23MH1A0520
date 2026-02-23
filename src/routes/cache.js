const express = require("express");
const router = express.Router();
const redis = require("../config/redis");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/invalidate", authMiddleware, async (req, res) => {
  try {
    await redis.flushdb();

    res.status(200).json({
      status: "success",
      message: "Cache cleared successfully"
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to clear cache"
    });
  }
});

module.exports = router;