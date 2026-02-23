const redis = require("redis");

const client = redis.createClient({
  url: process.env.REDIS_URL
});

if (process.env.NODE_ENV !== "test") {
  client.connect();

  client.on("connect", () => {
    console.log("Redis connected successfully");
  });

  client.on("error", (err) => {
    console.error("Redis error:", err);
  });
}

module.exports = client;