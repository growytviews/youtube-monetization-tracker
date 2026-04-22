/* YouTube Monetization Progress Tracker
 * Grow YT Views (growytviews.com) – free creator tool
 * All calculations run locally. No data leaves the browser.
 */

(function () {
  "use strict";

  const SUB_GOAL = 1000;
  const HOUR_GOAL = 4000;

  const form = document.getElementById("tracker-form");
  const results = document.getElementById("results");
  const resetBtn = document.getElementById("reset-btn");

  const subsFill = document.getElementById("subs-fill");
  const hoursFill = document.getElementById("hours-fill");
  const subsText = document.getElementById("subs-text");
  const hoursText = document.getElementById("hours-text");

  const etaSubs = document.getElementById("eta-subs");
  const etaHours = document.getElementById("eta-hours");
  const etaTotal = document.getElementById("eta-total");
  const verdict = document.getElementById("verdict");

  function num(id) {
    const v = parseFloat(document.getElementById(id).value);
    return isNaN(v) || v < 0 ? 0 : v;
  }

  function formatInt(n) {
    return n.toLocaleString("en-IN");
  }

  function formatDays(days) {
    if (!isFinite(days)) return "∞";
    if (days <= 0) return "Achieved";
    if (days < 30) return Math.ceil(days) + " days";
    if (days < 365) return Math.round(days / 30) + " months";
    return (days / 365).toFixed(1) + " years";
  }

  function daysToHumanDate(days) {
    if (!isFinite(days) || days <= 0) return "";
    const d = new Date();
    d.setDate(d.getDate() + Math.ceil(days));
    return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
  }

  function calculate(e) {
    e.preventDefault();

    const subs = num("subs");
    const hours = num("hours");
    const dailySubs = num("dailySubs");
    const dailyHours = num("dailyHours");

    // Progress percentages (capped at 100)
    const subsPct = Math.min(100, (subs / SUB_GOAL) * 100);
    const hoursPct = Math.min(100, (hours / HOUR_GOAL) * 100);

    // Update bars
    requestAnimationFrame(() => {
      subsFill.style.width = subsPct + "%";
      hoursFill.style.width = hoursPct + "%";
    });

    subsText.textContent = formatInt(subs) + " / " + formatInt(SUB_GOAL)
      + " (" + subsPct.toFixed(1) + "%)";
    hoursText.textContent = formatInt(hours) + " / " + formatInt(HOUR_GOAL)
      + " (" + hoursPct.toFixed(1) + "%)";

    // ETA calculations
    const subsRemaining = Math.max(0, SUB_GOAL - subs);
    const hoursRemaining = Math.max(0, HOUR_GOAL - hours);

    const daysForSubs = dailySubs > 0 ? subsRemaining / dailySubs : Infinity;
    const daysForHours = dailyHours > 0 ? hoursRemaining / dailyHours : Infinity;

    etaSubs.textContent = subsRemaining === 0 ? "Achieved ✓" : formatDays(daysForSubs);
    etaHours.textContent = hoursRemaining === 0 ? "Achieved ✓" : formatDays(daysForHours);

    // Total = whichever takes longer (both must be met)
    const totalDays = Math.max(daysForSubs, daysForHours);

    if (subsRemaining === 0 && hoursRemaining === 0) {
      etaTotal.textContent = "You're eligible! 🎉";
      verdict.className = "verdict done";
      verdict.innerHTML = "🎉 <strong>Congratulations!</strong> You meet both thresholds for the YouTube Partner Program. Apply via YouTube Studio → Earn.";
    } else if (!isFinite(totalDays)) {
      etaTotal.textContent = "Need more growth data";
      verdict.className = "verdict warning";
      verdict.innerHTML = "⚠️ Your current daily growth is <strong>0</strong> in one or both areas. Focus on consistent uploads and promotion to start the clock.";
    } else {
      const humanDate = daysToHumanDate(totalDays);
      etaTotal.textContent = formatDays(totalDays);

      let msg = "At your current pace, you'll hit monetization around <strong>"
        + humanDate + "</strong>.";

      if (daysForSubs > daysForHours) {
        msg += " Subscribers are your bottleneck — focus on strong hooks, thumbnails, and a clear channel niche.";
      } else if (daysForHours > daysForSubs) {
        msg += " Watch hours are your bottleneck — make longer videos (8+ minutes) and improve retention in the first 30 seconds.";
      } else {
        msg += " You're growing evenly on both fronts — keep up the consistency.";
      }

      verdict.className = totalDays < 180 ? "verdict" : "verdict warning";
      verdict.innerHTML = msg;
    }

    results.classList.remove("hidden");
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", calculate);

  resetBtn.addEventListener("click", function () {
    results.classList.add("hidden");
    subsFill.style.width = "0%";
    hoursFill.style.width = "0%";
  });
})();
