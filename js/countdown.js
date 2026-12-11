/* Pure countdown maths, kept separate so it can be tested in Node (tests/countdown.test.js). */
function getCountdown(targetMs, dayEndMs, nowMs) {
  if (nowMs > dayEndMs) return { state: "done" };
  if (nowMs >= targetMs) return { state: "today" };
  var s = Math.floor((targetMs - nowMs) / 1000);
  return {
    state: "counting",
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60
  };
}

if (typeof module !== "undefined") module.exports = getCountdown;
