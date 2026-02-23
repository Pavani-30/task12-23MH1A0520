const redisClient = require("../config/redis");

const cacheMiddleware = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === "test") {
      return next();
    }

    const key = req.originalUrl;

    const cachedData = await redisClient.get(key);

    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    const originalJson = res.json.bind(res);

    res.json = async (body) => {
      try {
        await redisClient.set(key, JSON.stringify(body), {
          EX: 60 
        });
      } catch (err) {
        console.error("Redis SET error:", err.message);
      }

      return originalJson(body);
    };

    next();

  } catch (error) {
    console.error("Cache middleware error:", error.message);
    next();
  }
};

module.exports = cacheMiddleware;