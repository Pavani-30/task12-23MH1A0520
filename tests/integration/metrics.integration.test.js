const request = require("supertest");
const app = require("../../src/app");

describe("Metrics API", () => {

  it("should return 400 if dates missing", async () => {
    const response = await request(app)
      .get("/api/v1/metrics/daily");

    expect(response.statusCode).toBe(400);
  });

  it("should return 200 for valid request", async () => {
    const response = await request(app)
      .get("/api/v1/metrics/daily")
      .query({
        start_date: "2026-01-01",
        end_date: "2026-01-10"
      })
      .set("X-API-Key", process.env.API_KEY);

    expect(response.statusCode).toBe(200);
  });

});