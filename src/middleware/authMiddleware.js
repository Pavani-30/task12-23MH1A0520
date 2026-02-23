module.exports = (req, res, next) => {
  try {
    const apiKey = req.headers["x-api-key"];

    if (!apiKey) {
      return res.status(401).json({
        status: "error",
        message: "Missing X-API-Key header"
      });
    }

    if (apiKey !== process.env.API_KEY) {
      return res.status(401).json({
        status: "error",
        message: "Invalid API key"
      });
    }

    req.client_id = apiKey;

    next();

  } catch (error) {
    console.error("Auth middleware error:", error.message);

    return res.status(500).json({
      status: "error",
      message: "Authentication processing failed"
    });
  }
};