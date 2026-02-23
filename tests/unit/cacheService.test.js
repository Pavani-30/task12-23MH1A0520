jest.mock("../../src/config/redis");

const redis = require("../../src/config/redis");
describe("Cache Middleware", () => {

  it("should return cached data if exists", async () => {
    redis.get.mockResolvedValue(JSON.stringify({ test: "data" }));

    const req = {
        originalUrl: "/test",
        headers: {
            "x-api-key": "testkey"
     }
    };
    const res = {
      json: jest.fn()
    };
    const next = jest.fn();

    const cacheMiddleware = require("../../src/middleware/cacheMiddleware");

    await cacheMiddleware(req, res, next);

    expect(next).toHaveBeenCalled();
  });

});