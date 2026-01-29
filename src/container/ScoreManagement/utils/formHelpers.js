/**
 * Form Helper Utilities
 * Shared utility functions for form handling
 */

/**
 * Prevents scroll wheel from changing number input values
 * @param {Event} e - The wheel event
 */
export const handleWheel = (e) => {
  e.target.blur();
};

/**
 * Distributes total score equally among all options
 * @param {string|number} totalScore - The total score to distribute
 * @param {number} numberOfOptions - Number of options to distribute among
 * @param {Array<Function>} setters - Array of setter functions for each option
 */
export const distributeScoreEqually = (totalScore, numberOfOptions, setters) => {
  if (
    !totalScore ||
    numberOfOptions <= 0 ||
    !setters ||
    setters.length === 0
  ) {
    return;
  }

  const total = parseFloat(totalScore);
  if (isNaN(total) || total <= 0) {
    return;
  }

  // Calculate exact decimal score per option
  const scorePerOption = total / numberOfOptions;

  // Distribute exact decimal score to all options
  setters.forEach((setter) => {
    setter(scorePerOption.toString());
  });
};

/**
 * Initialize form data structure from configuration
 * @param {Object} config - Form configuration object
 * @returns {Object} Initialized form data
 */
export const initializeFormData = (config) => {
  const formData = {};
  
  config.sections.forEach((section) => {
    section.questions.forEach((question) => {
      formData[question.id] = {};
      
      if (question.type === "ratio" && question.fields) {
        question.fields.forEach((field) => {
          formData[question.id][field.name] = "";
        });
      } else if (question.type === "percentage") {
        formData[question.id].value = "";
      } else if (question.type === "table") {
        // Get options from categories or direct options
        const tableOptions = question.categories
          ? question.categories.flatMap((cat) => cat.options)
          : question.options || [];
        tableOptions.forEach((option) => {
          formData[question.id][option.key] = "";
        });
        if (question.hasTotalScore) {
          formData[question.id].totalMarks = "";
        }
      } else if (question.type === "optionGroup" && question.options) {
        question.options.forEach((option) => {
          formData[question.id][option.key] = "";
        });
        if (question.hasTotalScore) {
          formData[question.id].totalMarks = "";
        }
      }
    });
  });
  
  return formData;
};
