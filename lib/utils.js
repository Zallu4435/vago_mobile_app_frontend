// lib/utils.js

export function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatShortDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatFullDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatMonthYear(dateString) {
  if (!dateString) return "";
  // Handle YYYY-MM format specifically
  const date = dateString.includes("-") && dateString.split("-").length === 2
    ? new Date(dateString + "-01")
    : new Date(dateString);

  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function formatShortMonthYear(dateString) {
  if (!dateString) return "";
  const date = dateString.includes("-") && dateString.split("-").length === 2
    ? new Date(dateString + "-01")
    : new Date(dateString);

  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });
}


export function formatCurrency(amount, currency = "₹", showSign = false) {
  const num = parseFloat(amount);
  if (isNaN(num)) return `${currency}0.00`;

  const sign = showSign ? (num > 0 ? "+" : num < 0 ? "-" : "") : "";
  return `${sign}${currency}${Math.abs(num).toFixed(2)}`;
}

export const getTodayISO = () => {
  return new Date().toISOString().slice(0, 10);
};

export const getCurrentMonthISO = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

export const getFirstDayOfMonthISO = (date = new Date()) => {
  return new Date(date.getFullYear(), date.getMonth(), 1).toISOString().slice(0, 10);
};

export const getLastMonthISO = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString().slice(0, 10);
};

export const getThreeMonthsAgoISO = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() - 3, 1).toISOString().slice(0, 10);
};

export const toISODate = (date) => {
  if (!date) return "";
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
};

export const formatRelativePeriod = (period) => {
  switch (period) {
    case "3months": return "Last 3 months";
    case "6months": return "Last 6 months";
    case "year": return "Last year";
    case "currentMonth": return "Current month";
    case "lastMonth": return "Last month";
    case "all": return "All time";
    default: return "All time";
  }
};

export const formatCustomDateRange = (startDateStr, endDateStr) => {
  if (!startDateStr || !endDateStr) return "";
  const startDate = new Date(startDateStr);
  const endDate = new Date(endDateStr);

  const optionsShort = { month: "short", day: "numeric" };
  const optionsFull = { month: "short", day: "numeric", year: "numeric" };

  return `${startDate.toLocaleDateString("en-US", optionsShort)} - ${endDate.toLocaleDateString("en-US", optionsFull)}`;
};

export const getDaysUntil = (dateString) => {
  if (!dateString) return 0;
  try {
    const target = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);
    const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    return isNaN(diff) ? 0 : diff;
  } catch (error) {
    return 0;
  }
};


export const getLastDayOfMonthISO = (date = new Date()) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).toISOString().slice(0, 10);
};

export const getDateRangeStart = (range) => {
  const now = new Date();
  switch (range) {
    case "week":
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return weekAgo.toISOString().slice(0, 10);
    case "month":
      return getFirstDayOfMonthISO();
    case "year":
      return getYearStartISO();
    case "all":
    default:
      return null;
  }
};

export const getYearStartISO = (date = new Date()) => {
  return new Date(date.getFullYear(), 0, 1).toISOString().slice(0, 10);
};

export const getDateRangeEnd = (range) => {
  const now = new Date();
  switch (range) {
    case "week":
    case "month":
    case "year":
      return getTodayISO();
    case "all":
    default:
      return null;
  }
};


