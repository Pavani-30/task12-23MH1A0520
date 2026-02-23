const redis = require("../config/redis");

const rateLimitMiddleware = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === "test") {
      return next();
    }
    const limit = parseInt(process.env.RATE_LIMIT_REQUESTS) || 10;
    const windowSeconds = parseInt(process.env.RATE_LIMIT_WINDOW_SECONDS) || 60;

    
    const clientId = req.client_id || req.ip;
    const key = `rate_limit:${clientId}`;

    const now = Date.now();
    const windowStart = now - windowSeconds * 1000;

    await redis.zremrangebyscore(key, 0, windowStart);

    const currentCount = await redis.zcard(key);

    if (currentCount >= limit) {
      const oldestRequest = await redis.zrange(key, 0, 0, "WITHSCORES");

      const retryAfterSeconds = Math.ceil(
        (oldestRequest[1] - windowStart) / 1000
      );

      res.set("X-RateLimit-Limit", limit);
      res.set("X-RateLimit-Remaining", 0);
      res.set("Retry-After", retryAfterSeconds);

      return res.status(429).json({
        status: "error",
        message: "Too Many Requests"
      });
    }

    
    await redis.zadd(key, now, now);

    
    await redis.expire(key, windowSeconds);

    res.set("X-RateLimit-Limit", limit);
    res.set("X-RateLimit-Remaining", limit - currentCount - 1);

    next();

  } catch (error) {
    console.error("Rate limiter error:", error.message);
    next(); 
  }
};

module.exports = rateLimitMiddleware;