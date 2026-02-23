const request = require("supertest");
const app = require("../../src/app");
test("Cache should improve response time", async () => {

  const start1 = Date.now();
  await request(app)
    .get("/api/v1/metrics/daily");
  const time1 = Date.now() - start1;

  const start2 = Date.now();
  await request(app)
    .get("/api/v1/metrics/daily");
  const time2 = Date.now() - start2;

  expect(time2).toBeLessThan(time1);
});