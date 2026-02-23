require("dotenv").config();
const express = require("express");
const cors = require("cors");

const metricsRoutes = require("./routes/metrics");

const app = express();
const cacheRoutes = require("./routes/cache");

app.use("/api/v1/cache", cacheRoutes);

app.use(cors());
app.use(express.json());


app.use("/api/v1/metrics", metricsRoutes);


app.get("/health", (req, res) => {
  res.json({ status: "success", message: "API is running" });
});


app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    status: "error",
    message: err.message || "Internal Server Error"
  });
});

const PORT = process.env.PORT || 8080;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;