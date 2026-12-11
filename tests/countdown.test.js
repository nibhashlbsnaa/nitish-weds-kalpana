// Run: node tests/countdown.test.js
const assert = require("assert");
const getCountdown = require("../js/countdown.js");

const target = Date.parse("2027-02-15T00:00:00+05:30");
const dayEnd = Date.parse("2027-02-15T23:59:59+05:30");

assert.deepStrictEqual(
  getCountdown(target, dayEnd, target - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000),
  { state: "counting", days: 2, hours: 3, minutes: 4, seconds: 5 }
);
assert.deepStrictEqual(getCountdown(target, dayEnd, target - 999), { state: "counting", days: 0, hours: 0, minutes: 0, seconds: 0 });
assert.strictEqual(getCountdown(target, dayEnd, target).state, "today");
assert.strictEqual(getCountdown(target, dayEnd, dayEnd).state, "today");
assert.strictEqual(getCountdown(target, dayEnd, dayEnd + 1000).state, "done");
// The site's own config must parse to real dates.
global.window = {};
require("../js/wedding-data.js");
const w = global.window.WEDDING.wedding;
assert.ok(!isNaN(Date.parse(w.startsAt)) && !isNaN(Date.parse(w.date + "T23:59:59+05:30")));
console.log("countdown tests passed");
