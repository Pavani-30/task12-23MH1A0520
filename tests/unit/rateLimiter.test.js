const { checkLimit } = require("../../src/utils/rateLimiterHelper");

describe("Rate Limiter", () => {

  it("should allow request under limit", () => {
    expect(checkLimit(5, 10)).toBe(true);
  });

  it("should block request over limit", () => {
    expect(checkLimit(11, 10)).toBe(false);
  });

});