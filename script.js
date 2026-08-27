// Interest Rate Calculator
//
// calculate() holds the business logic on its own so that it can be unit
// tested with Jasmine without needing a browser or a DOM.

function calculate(principal, rate, years) {
  const p = Number(principal);
  const r = Number(rate);
  const y = Number(years);

  if (!Number.isFinite(p) || !Number.isFinite(r) || !Number.isFinite(y)) {
    return NaN;
  }

  return (p * r * y) / 100;
}

// Reads the three inputs, converts them to numbers, and writes the result
// back into the page.
function compute() {
  const principalInput = document.getElementById("principal");
  const rateInput = document.getElementById("rate");
  const yearsInput = document.getElementById("years");
  const result = document.getElementById("result");

  // Guard against a missing element so the handler never throws a TypeError.
  if (!principalInput || !rateInput || !yearsInput || !result) {
    return;
  }

  // Input values arrive as strings, so convert every one of them to a number
  // before it is used in a calculation.
  const principal = Number(principalInput.value);
  const rate = Number(rateInput.value);
  const years = Number(yearsInput.value);

  if (!principal || principal <= 0) {
    result.innerHTML = "Please enter a positive number for the amount.";
    principalInput.focus();
    return;
  }

  if (!Number.isFinite(rate) || !Number.isFinite(years) || rate < 0 || years < 0) {
    result.innerHTML = "Please enter positive numbers for the rate and the years.";
    return;
  }

  const interest = calculate(principal, rate, years);
  const year = new Date().getFullYear() + Number(years);

  result.innerHTML =
    "If you deposit <mark>" +
    principal +
    "</mark>,<br>at an interest rate of <mark>" +
    rate +
    "%</mark>,<br>you will receive an amount of <mark>" +
    interest.toFixed(2) +
    "</mark>,<br>in the year <mark>" +
    year +
    "</mark>";
}

// Export for Jasmine when running under Node. The browser has no `module`,
// so this block is skipped there.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculate, compute };
}
