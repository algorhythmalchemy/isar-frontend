export const STATUS_CLARIFICATIONS = {
  CREATE: "clarification_created",
  REQUIRED: "clarification_required",
  SUBMITTED: "clarification_submitted",
  REVIEW: "clarification_under_review",
  CLOSED: "clarification_closed",
  SAVE: "save",
  NEW: "new",
  PAID: "paid",
  COMPLETED: "completed",
};

export const STATUS_INSTITUTE = {
  // PENDING: "PENDING",
  ASSIGNED: "ASSIGNED",
  INPROGRESS: "IN_PROGRESS",
  ACCEPT: "accepted",
  REJECT: "rejected",
  REVIEW: "under_review",
  COMPLETED: "COMPLETED",
  OVERDUE: "OVERDUE",
  REASSIGNED: "REASSIGNED",
};

const fallbackFormat = (key) =>
  key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()); // Title Case

export const getClarificationStatusLabel = (key) => {
  const statusMap = {
    clarification_created: "Clarification Created",
    clarification_required: "Submitted to HEI",
    clarification_submitted: "Clarification Submitted",
    clarification_under_review: "Under Review",
    clarification_closed: "Clarification Closed",
  };

  return statusMap[key] || fallbackFormat(key);
};

export const deepMerge = (target, source) => {
  // If target is null or undefined, use source entirely
  if (target === null || target === undefined) {
    return Array.isArray(source)
      ? source.map((item) => deepMerge(undefined, item))
      : typeof source === "object"
      ? deepMerge({}, source)
      : source;
  }

  // If both are arrays, merge index-wise
  if (Array.isArray(target) && Array.isArray(source)) {
    const maxLength = Math.max(target.length, source.length);
    const merged = [];
    for (let i = 0; i < maxLength; i++) {
      merged[i] = deepMerge(target[i], source[i]);
    }
    return merged;
  }

  // If both are objects, merge keys recursively
  if (
    typeof target === "object" &&
    typeof source === "object" &&
    !Array.isArray(target) &&
    !Array.isArray(source)
  ) {
    const result = { ...target };
    for (const key of Object.keys(source)) {
      result[key] = deepMerge(target[key], source[key]);
    }
    return result;
  }

  // Primitive or type mismatch: override
  return source;
};

export function hasAnyClarificationRequiredTrue(data) {
  if (typeof data !== "object" || data === null) return false;

  // If the current object has isClarificationRequired: true, return true
  if (
    data.hasOwnProperty("isClarificationRequired") &&
    data.isClarificationRequired === true
  ) {
    return true;
  }

  // If it's an array, check each item
  if (Array.isArray(data)) {
    for (const item of data) {
      if (hasAnyClarificationRequiredTrue(item)) return true;
    }
  }

  // If it's an object, check each property recursively
  for (const key in data) {
    if (hasAnyClarificationRequiredTrue(data[key])) return true;
  }

  return false;
}

export function countClarificationRequiredBySection(data) {
  const sections = [
    "basicEligibility",
    "generalInformation",
    "academicInformation",
    "declarationAndPayment",
  ];
  const result = {};

  for (const section of sections) {
    result[section] = countTrueInSection(data[section]);
  }

  return result;
}

// Helper: Recursive count of true `isClarificationRequired`
function countTrueInSection(obj) {
  if (typeof obj !== "object" || obj === null) return 0;

  let count = 0;

  if (
    obj.hasOwnProperty("isClarificationRequired") &&
    obj.isClarificationRequired === true
  ) {
    count++;
  }

  if (Array.isArray(obj)) {
    for (const item of obj) {
      count += countTrueInSection(item);
    }
  } else {
    for (const key in obj) {
      count += countTrueInSection(obj[key]);
    }
  }

  return count;
}
