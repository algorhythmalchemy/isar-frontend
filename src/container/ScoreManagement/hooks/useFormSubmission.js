import { useState, useCallback } from "react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import useNotifier from "@/components/NotifierProvider/useNotifier";

/**
 * Custom hook for handling form submissions
 * Converts form data to API payload format and handles submission
 */
export const useFormSubmission = (config, formData, institutionCategory, collegeTypeId) => {
  const { userInfo } = useAuth();
  const { notify } = useNotifier();
  const [sectionStatus, setSectionStatus] = useState({});

  const buildQuestionPayload = (question, questionData) => {
    const payload = { questionId: question.id };

    switch (question.type) {
      case "ratio":
        if (question.submitMapping) {
          // Map fields to API format
          Object.keys(question.submitMapping).forEach((apiField) => {
            const formField = question.submitMapping[apiField];
            payload[apiField] = questionData[formField] || "";
          });
        } else {
          // Default mapping
          payload[question.fields[0].submitField || "totalMarks"] = questionData[question.fields[0].name] || "";
          payload[question.fields[1].submitField || question.fields[1].name] = questionData[question.fields[1].name] || "";
        }
        break;

      case "percentage":
        payload.percentage = questionData.value || "";
        break;

      case "table":
        // For table type, get options from categories or direct options
        const tableOptions = question.categories
          ? question.categories.flatMap((cat) => cat.options)
          : question.options || [];
        if (tableOptions.length > 0) {
          payload.noOfOptions = tableOptions.length;
          payload.eachOptionMarks = {};
          tableOptions.forEach((option, index) => {
            payload.eachOptionMarks[index + 1] = questionData[option.key] || "";
          });
          if (question.hasTotalScore && questionData.totalMarks) {
            payload.totalMarks = questionData.totalMarks;
          }
        }
        break;
      case "optionGroup":
        if (question.options) {
          payload.noOfOptions = question.options.length;
          payload.eachOptionMarks = {};
          question.options.forEach((option, index) => {
            payload.eachOptionMarks[index + 1] = questionData[option.key] || "";
          });
          if (question.hasTotalScore && questionData.totalMarks) {
            payload.totalMarks = questionData.totalMarks;
          }
        }
        break;

      default:
        console.warn(`Unknown question type for submission: ${question.type}`);
    }

    return payload;
  };

  const submitAttribute = useCallback(
    async (attributeId) => {
      const section = config.sections.find((s) => s.id === parseInt(attributeId));
      if (!section) {
        notify({
          message: "Section not found",
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
        return;
      }

      const questions = section.questions.map((question) => {
        const questionData = formData[question.id] || {};
        return buildQuestionPayload(question, questionData);
      });

      const payload = {
        variantId: 2222, // This should come from config
        instituteId: userInfo?.instituteId || 7777,
        attributeId: attributeId.toString(),
        institutionCategory,
        collegeTypeId,
        questions,
      };

      try {
        await axios.post(
          "http://localhost:8080/api/questions/saveAttribute",
          payload
        );

        setSectionStatus((prev) => ({
          ...prev,
          [attributeId]: {
            answered: questions.length,
            total: section.totalQuestions,
          },
        }));

        notify({
          message: `${section.title} submitted successfully`,
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      } catch (error) {
        console.error(error);
        notify({
          message: error?.response?.data?.message || "Submission failed",
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      }
    },
    [config, formData, institutionCategory, collegeTypeId, userInfo, notify]
  );

  return {
    submitAttribute,
    sectionStatus,
  };
};
