const express = require("express");
const router = express.Router();

const metricsService = require("../services/metricsService");
const rateLimitMiddleware = require("../middleware/rateLimitMiddleware");
const cacheMiddleware = require("../middleware/cacheMiddleware");
const isValidDateFormat = (dateStr) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateStr)) return false;

  const date = new Date(dateStr);
  return !isNaN(date.getTime());
};

router.get("/daily", rateLimitMiddleware, cacheMiddleware, async (req, res, next) => {
  try {
    const { start_date, end_date } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({
        status: "error",
        message: "start_date and end_date are required"
      });
    }

    if (start_date > end_date) {
      return res.status(400).json({
        status: "error",
        message: "start_date cannot be after end_date"
      });
    }

    const data = await metricsService.getDailyMetrics(start_date, end_date);

    res.json({
      status: "success",
      data
    });

  } catch (error) {
    next(error);
  }
});

router.get("/hourly",rateLimitMiddleware, cacheMiddleware, async (req, res, next) => {
  try {
    const { start_date, end_date } = req.query;
    const data = await metricsService.getHourlyMetrics(start_date, end_date);
    res.json({ status: "success", data });
  } catch (err) {
    next(err);
  }
});

router.get("/summary", cacheMiddleware, async (req, res, next) => {
  try {
    const data = await metricsService.getSummaryMetrics();

    res.json({
      status: "success",
      data
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;