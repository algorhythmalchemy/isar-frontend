import React from "react";
import RatioField from "./FormFieldTypes/RatioField";
import PercentageField from "./FormFieldTypes/PercentageField";
import TableLikeField from "./FormFieldTypes/TableLikeField";
import OptionGroupField from "./FormFieldTypes/OptionGroupField";

/**
 * FormFieldRenderer Component
 * Renders the appropriate field component based on question type
 */
const FormFieldRenderer = ({
  question,
  formData,
  updateField,
  errors,
  onDistributeScore,
}) => {
  const value = formData[question.id] || {};

  switch (question.type) {
    case "ratio":
      return (
        <RatioField
          questionId={question.id}
          config={question}
          value={value}
          onChange={updateField}
          errors={errors}
        />
      );
    case "percentage":
      return (
        <PercentageField
          questionId={question.id}
          config={question}
          value={value}
          onChange={updateField}
          errors={errors}
        />
      );
    case "table":
      return (
        <TableLikeField
          questionId={question.id}
          config={question}
          value={value}
          onChange={updateField}
          errors={errors}
          onDistributeScore={onDistributeScore}
        />
      );
    case "optionGroup":
      return (
        <OptionGroupField
          questionId={question.id}
          config={question}
          value={value}
          onChange={updateField}
          errors={errors}
          onDistributeScore={onDistributeScore}
        />
      );
    default:
      console.warn(`Unknown question type: ${question.type}`);
      return null;
  }
};

export default FormFieldRenderer;
