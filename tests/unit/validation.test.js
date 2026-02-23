const { isValidDateFormat } = require("../../src/utils/dateValidator");

describe("Date Validation", () => {

  test("Valid date format", () => {
    expect(isValidDateFormat("2026-01-01")).toBe(true);
  });

  test("Invalid date format", () => {
    expect(isValidDateFormat("01-01-2026")).toBe(false);
  });

});