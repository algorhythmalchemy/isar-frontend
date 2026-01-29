import { useState, useCallback } from "react";
import { initializeFormData } from "../utils/formHelpers";

/**
 * Custom hook for managing form state
 * Dynamically creates and manages form state based on configuration
 */
export const useFormState = (config) => {
  const [formData, setFormData] = useState(() => initializeFormData(config));
  const [fieldErrors, setFieldErrors] = useState({});

  const updateField = useCallback(
    (questionId, fieldName, value) => {
      setFormData((prev) => ({
        ...prev,
        [questionId]: {
          ...prev[questionId],
          [fieldName]: value,
        },
      }));

      // Clear error if exists
      const errorKey = `${questionId}_${fieldName}`;
      if (fieldErrors[errorKey]) {
        setFieldErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[errorKey];
          return newErrors;
        });
      }
    },
    [fieldErrors]
  );

  const setFieldError = useCallback((questionId, fieldName, errorMessage) => {
    const errorKey = `${questionId}_${fieldName}`;
    setFieldErrors((prev) => ({
      ...prev,
      [errorKey]: errorMessage,
    }));
  }, []);

  const clearFieldError = useCallback((questionId, fieldName) => {
    const errorKey = `${questionId}_${fieldName}`;
    setFieldErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[errorKey];
      return newErrors;
    });
  }, []);

  const resetForm = useCallback(() => {
    setFormData(initializeFormData(config));
    setFieldErrors({});
  }, [config]);

  return {
    formData,
    updateField,
    fieldErrors,
    setFieldError,
    clearFieldError,
    resetForm,
  };
};
