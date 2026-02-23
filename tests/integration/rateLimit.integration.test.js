const request = require("supertest");
const app = require("../../src/app");

describe("Rate Limit Integration", () => {

  it("Should allow requests in test mode", async () => {

    for (let i = 0; i < 10; i++) {
      await request(app)
        .get("/api/v1/metrics/daily")
        .query({
          start_date: "2026-01-01",
          end_date: "2026-01-10"
        });
    }

    const res = await request(app)
      .get("/api/v1/metrics/daily")
      .query({
        start_date: "2026-01-01",
        end_date: "2026-01-10"
      });

    expect(res.statusCode).toBe(200);
  });

});