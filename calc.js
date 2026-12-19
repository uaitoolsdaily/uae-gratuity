/* UAE end-of-service gratuity calculation (Federal Decree-Law No. 33 of 2021, private sector, mainland).
   - Service under 1 year: no gratuity.
   - First 5 years: 21 days of basic salary per year.
   - Beyond 5 years: 30 days of basic salary per year.
   - Partial years are pro-rated. Unpaid leave days are excluded from service.
   - Daily wage = basic monthly salary / 30.
   - Total capped at 2 years (24 months) of basic salary. */
function calcGratuity(basic, startStr, endStr, unpaidDays) {
  const start = new Date(startStr + "T00:00:00Z");
  const end = new Date(endStr + "T00:00:00Z");
  if (isNaN(start) || isNaN(end) || end < start || !(basic > 0)) return null;
  const totalDays = Math.round((end - start) / 86400000) + 1;
  const serviceDays = Math.max(totalDays - Math.max(unpaidDays || 0, 0), 0);
  const years = serviceDays / 365;
  const daily = basic / 30;
  if (years < 1) {
    return { years, serviceDays, eligible: false, daysFirst: 0, daysAfter: 0, uncapped: 0, amount: 0, capped: false, daily };
  }
  const daysFirst = Math.min(years, 5) * 21;
  const daysAfter = Math.max(years - 5, 0) * 30;
  const uncapped = (daysFirst + daysAfter) * daily;
  const cap = basic * 24;
  const capped = uncapped > cap;
  return { years, serviceDays, eligible: true, daysFirst, daysAfter, uncapped, amount: capped ? cap : uncapped, capped, daily };
}
if (typeof module !== "undefined") module.exports = { calcGratuity };
