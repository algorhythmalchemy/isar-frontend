/**
 * Generic error handler that processes various types of errors
 * and returns standardized error information
 */

// Error severity levels
export const ERROR_SEVERITY = {
  INFO: "info",
  WARNING: "warning",
  ERROR: "error",
  CRITICAL: "critical",
};

// Common error types
export const ERROR_TYPES = {
  NETWORK: "NETWORK_ERROR",
  VALIDATION: "VALIDATION_ERROR",
  AUTHENTICATION: "AUTHENTICATION_ERROR",
  AUTHORIZATION: "AUTHORIZATION_ERROR",
  NOT_FOUND: "NOT_FOUND_ERROR",
  CONFLICT: "CONFLICT_ERROR",
  SERVER: "SERVER_ERROR",
  TIMEOUT: "TIMEOUT_ERROR",
  RATE_LIMIT: "RATE_LIMIT_ERROR",
  UNKNOWN: "UNKNOWN_ERROR",
};

// HTTP status code mappings
const STATUS_CODE_MAP = {
  400: { type: ERROR_TYPES.VALIDATION, severity: ERROR_SEVERITY.ERROR },
  401: { type: ERROR_TYPES.AUTHENTICATION, severity: ERROR_SEVERITY.ERROR },
  403: { type: ERROR_TYPES.AUTHORIZATION, severity: ERROR_SEVERITY.ERROR },
  404: { type: ERROR_TYPES.NOT_FOUND, severity: ERROR_SEVERITY.WARNING },
  409: { type: ERROR_TYPES.CONFLICT, severity: ERROR_SEVERITY.ERROR },
  422: { type: ERROR_TYPES.VALIDATION, severity: ERROR_SEVERITY.ERROR },
  429: { type: ERROR_TYPES.RATE_LIMIT, severity: ERROR_SEVERITY.WARNING },
  500: { type: ERROR_TYPES.SERVER, severity: ERROR_SEVERITY.CRITICAL },
  502: { type: ERROR_TYPES.SERVER, severity: ERROR_SEVERITY.CRITICAL },
  503: { type: ERROR_TYPES.SERVER, severity: ERROR_SEVERITY.CRITICAL },
  504: { type: ERROR_TYPES.TIMEOUT, severity: ERROR_SEVERITY.ERROR },
};

// Default error messages
const DEFAULT_MESSAGES = {
  [ERROR_TYPES.NETWORK]: "Network error - please check your connection",
  [ERROR_TYPES.VALIDATION]: "Please check your input and try again",
  [ERROR_TYPES.AUTHENTICATION]: "Authentication required - please login",
  [ERROR_TYPES.AUTHORIZATION]: "You don't have permission for this action",
  [ERROR_TYPES.NOT_FOUND]: "The requested resource was not found",
  [ERROR_TYPES.CONFLICT]: "Resource already exists or conflict detected",
  [ERROR_TYPES.SERVER]: "Server error - please try again later",
  [ERROR_TYPES.TIMEOUT]: "Request timed out - please try again",
  [ERROR_TYPES.RATE_LIMIT]:
    "Too many requests - please wait before trying again",
  [ERROR_TYPES.UNKNOWN]: "An unexpected error occurred",
};

/**
 * Extracts error details from various error object structures
 * @param {Error|Object} error - The error object
 * @returns {Object} Extracted error details
 */
const extractErrorDetails = (error) => {
  const details = {
    statusCode: null,
    statusType: null,
    message: null,
    originalError: error,
  };

  // Handle HTTP response errors (axios, fetch, etc.)
  if (error.response) {
    details.statusCode = error.response.status || error.response.statusCode;

    // Try different response data structures
    const responseData = error.response.data || error.response.body || {};

    details.statusType =
      responseData.statusType ||
      responseData.error_type ||
      responseData.type ||
      responseData.code;

    details.message =
      responseData.message ||
      responseData.error ||
      responseData.detail ||
      responseData.description ||
      error.response.statusText;
  }
  // Handle network errors
  else if (error.request) {
    details.statusType = ERROR_TYPES.NETWORK;
    details.message = error.message;
  }
  // Handle JavaScript errors
  else if (error instanceof Error) {
    details.message = error.message;
    details.statusType = error.name || ERROR_TYPES.UNKNOWN;
  }
  // Handle string errors
  else if (typeof error === "string") {
    details.message = error;
  }
  // Handle plain objects
  else if (typeof error === "object" && error !== null) {
    details.statusCode = error.status || error.statusCode || error.code;
    details.statusType = error.type || error.error_type || error.name;
    details.message = error.message || error.error || error.description;
  }

  return details;
};

/**
 * Determines error type based on status code and other factors
 * @param {Object} details - Extracted error details
 * @returns {string} Error type
 */
const determineErrorType = (details) => {
  const { statusCode, statusType } = details;

  // Check status code mapping first
  if (statusCode && STATUS_CODE_MAP[statusCode]) {
    return STATUS_CODE_MAP[statusCode].type;
  }

  // Check status type patterns
  if (statusType) {
    const upperType = statusType.toString().toUpperCase();

    if (upperType.includes("VALIDATION") || upperType.includes("INVALID")) {
      return ERROR_TYPES.VALIDATION;
    }
    if (upperType.includes("AUTH") || upperType.includes("UNAUTHORIZED")) {
      return ERROR_TYPES.AUTHENTICATION;
    }
    if (upperType.includes("FORBIDDEN") || upperType.includes("PERMISSION")) {
      return ERROR_TYPES.AUTHORIZATION;
    }
    if (upperType.includes("NOT_FOUND") || upperType.includes("NOTFOUND")) {
      return ERROR_TYPES.NOT_FOUND;
    }
    if (upperType.includes("CONFLICT") || upperType.includes("DUPLICATE")) {
      return ERROR_TYPES.CONFLICT;
    }
    if (upperType.includes("TIMEOUT")) {
      return ERROR_TYPES.TIMEOUT;
    }
    if (upperType.includes("RATE") || upperType.includes("LIMIT")) {
      return ERROR_TYPES.RATE_LIMIT;
    }
    if (upperType.includes("NETWORK") || upperType.includes("CONNECTION")) {
      return ERROR_TYPES.NETWORK;
    }
    if (upperType.includes("SERVER") || upperType.includes("INTERNAL")) {
      return ERROR_TYPES.SERVER;
    }
  }

  return ERROR_TYPES.UNKNOWN;
};

/**
 * Determines error severity based on type and status code
 * @param {string} errorType - The error type
 * @param {number} statusCode - HTTP status code
 * @returns {string} Error severity
 */
const determineSeverity = (errorType, statusCode) => {
  if (statusCode && STATUS_CODE_MAP[statusCode]) {
    return STATUS_CODE_MAP[statusCode].severity;
  }

  switch (errorType) {
    case ERROR_TYPES.SERVER:
      return ERROR_SEVERITY.CRITICAL;
    case ERROR_TYPES.AUTHENTICATION:
    case ERROR_TYPES.AUTHORIZATION:
    case ERROR_TYPES.VALIDATION:
    case ERROR_TYPES.CONFLICT:
    case ERROR_TYPES.TIMEOUT:
      return ERROR_SEVERITY.ERROR;
    case ERROR_TYPES.NOT_FOUND:
    case ERROR_TYPES.RATE_LIMIT:
      return ERROR_SEVERITY.WARNING;
    case ERROR_TYPES.NETWORK:
    case ERROR_TYPES.UNKNOWN:
    default:
      return ERROR_SEVERITY.ERROR;
  }
};

/**
 * Generates a user-friendly error message
 * @param {string} errorType - The error type
 * @param {string} originalMessage - Original error message
 * @param {Object} context - Additional context
 * @returns {string} User-friendly message
 */
const generateUserMessage = (errorType, originalMessage, context = {}) => {
  // Use original message if it's user-friendly
  if (
    originalMessage &&
    !originalMessage.includes("stack") &&
    originalMessage.length < 200
  ) {
    return originalMessage;
  }

  // Apply context-specific customizations
  let message =
    DEFAULT_MESSAGES[errorType] || DEFAULT_MESSAGES[ERROR_TYPES.UNKNOWN];

  // Add context-specific details
  if (context.field && errorType === ERROR_TYPES.VALIDATION) {
    message = `Please check the ${context.field} field and try again`;
  }

  return message;
};

/**
 * Main error handler function
 * @param {Error|Object|string} error - The error to handle
 * @param {Object} options - Additional options
 * @returns {Object} Standardized error object
 */
export const handleError = (error, options = {}) => {
  const {
    context = {},
    includeStack = false,
    includeOriginal = false,
  } = options;

  try {
    // Extract error details
    const details = extractErrorDetails(error);

    // Determine error type and severity
    const errorType = determineErrorType(details);
    const severity = determineSeverity(errorType, details.statusCode);

    // Generate user-friendly message
    const message = generateUserMessage(errorType, details.message, context);

    // Build result object
    const result = {
      message,
      type: errorType,
      severity,
      statusCode: details.statusCode,
      timestamp: new Date().toISOString(),
      ...context,
    };

    // Add optional fields
    if (includeStack && error.stack) {
      result.stack = error.stack;
    }

    if (includeOriginal) {
      result.original = details.originalError;
    }

    return result;
  } catch (handlerError) {
    // Fallback if error handler itself fails
    return {
      message: DEFAULT_MESSAGES[ERROR_TYPES.UNKNOWN],
      type: ERROR_TYPES.UNKNOWN,
      severity: ERROR_SEVERITY.ERROR,
      statusCode: null,
      timestamp: new Date().toISOString(),
      handlerError: handlerError.message,
    };
  }
};

/**
 * Shorthand functions for common error types
 */
export const handleNetworkError = (error, options = {}) =>
  handleError(error, {
    ...options,
    context: { ...options.context, type: ERROR_TYPES.NETWORK },
  });

export const handleValidationError = (error, field, options = {}) =>
  handleError(error, {
    ...options,
    context: { ...options.context, field, type: ERROR_TYPES.VALIDATION },
  });

export const handleAuthError = (error, options = {}) =>
  handleError(error, {
    ...options,
    context: { ...options.context, type: ERROR_TYPES.AUTHENTICATION },
  });

/**
 * Utility function to check if an error is of a specific type
 * @param {Object} handledError - Error object from handleError
 * @param {string} errorType - Error type to check
 * @returns {boolean}
 */
export const isErrorType = (handledError, errorType) => {
  return handledError.type === errorType;
};

/**
 * Utility function to check if an error is critical
 * @param {Object} handledError - Error object from handleError
 * @returns {boolean}
 */
export const isCriticalError = (handledError) => {
  return handledError.severity === ERROR_SEVERITY.CRITICAL;
};

export default handleError;
