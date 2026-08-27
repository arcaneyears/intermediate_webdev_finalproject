const { calculate } = require("../src/script.js");

describe("Interest Rate Calculator", function () {
  it("should calculate the simple interest correctly", function () {
    // 10000 at 5% for 3 years = (10000 * 5 * 3) / 100 = 1500
    expect(calculate(10000, 5, 3)).toEqual(1500);
  });

  it("should convert string inputs to numbers before calculating", function () {
    // The same figures arriving as strings from the input fields must not be
    // concatenated, they must be converted and produce the same result.
    expect(calculate("10000", "5", "3")).toEqual(1500);
  });
});
