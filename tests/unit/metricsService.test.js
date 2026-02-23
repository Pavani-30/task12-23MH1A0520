const metricsService = require("../../src/services/metricsService");

describe("Metrics Service", () => {

  test("should return filtered daily metrics", async () => {
    const data = await metricsService.getDailyMetrics(
      "2026-01-01",
      "2026-01-10"
    );

    expect(Array.isArray(data)).toBe(true);
  });

  test("should return filtered hourly metrics", async () => {
    const data = await metricsService.getHourlyMetrics(
      "2026-01-01",
      "2026-01-02"
    );

    expect(Array.isArray(data)).toBe(true);
  });

});