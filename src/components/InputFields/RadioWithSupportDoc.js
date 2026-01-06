/* src/components/InputFields/RadioWithSupportDoc.jsx */
import React from "react";
import {
  Box,
  FormControl,
  FormHelperText,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import { useField, useFormikContext, getIn } from "formik";
import { useTranslation } from "react-i18next";

import HelpTooltip from "@/components/InputFields/HelpTool";
import SupportingDocument from "@/components/InputFields/SuportingDocument";

/**
 * Re-usable “single-select radio + supporting document” block
 *
 * @param {string}  name          Formik field name (must be an array!)
 * @param {string}  questionId    1.5, 1.6, …
 * @param {array}   labels        Labels in the same order as they will be stored
 * @param {string|node} helpText  HelpTooltip content
 * @param {string}  accept        Accepted file extensions (default ".pdf,.xls,.xlsx")
 */
const RadioWithSupportDoc = ({
  name,
  questionId,
  labels,
  helpText,
  accept = ".pdf,.xls,.xlsx",
  disabled = false,
}) => {
  const { t } = useTranslation();
  const { setFieldValue } = useFormikContext();
  const [field, meta] = useField(name); // field.value is an array

  /* selected option id (string) or "" */
  const selected =
    field.value && field.value[0]?.optionId !== undefined
      ? String(field.value[0].optionId)
      : "";

  const handleChange = (e) => {
    const optionId = e.target.value; // "0", "1", "2" …
    setFieldValue(name, [
      {
        optionId,
        documents: {
          purpose: labels[Number(optionId)],
          fileId: "",
          optionId,
          questionId,
          previewUrl: "",
        },
      },
    ]);
  };

  // Show supporting doc unless the choice explicitly doesn't require it.
  const showSupportingDoc =
    selected &&
    labels[Number(selected)] !== "None of the above" &&
    labels[Number(selected)] !== "No LMS Facility" &&
    labels[Number(selected)] !== "None";

  // --- SAFE error extraction: meta.error may be string OR object/array from Yup ---
  const getErrorMessage = () => {
    if (!meta.touched || !meta.error) return "";
    // if Yup returned a string
    if (typeof meta.error === "string") return meta.error;
  };

  const errorMessage = getErrorMessage();
  return (
    <>
      <FormControl component="fieldset" error={Boolean(errorMessage)}>
        {errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}

        <RadioGroup value={selected} onChange={handleChange}>
          {labels.map((label, idx) => (
            <Box
              key={idx}
              sx={{ display: "flex", alignItems: "center", mb: 1 }}
            >
              <Typography sx={{ width: "30px", fontWeight: "510" }}>
                {String.fromCharCode(97 + idx)}.
              </Typography>
              <Radio
                disabled={disabled}
                value={String(idx)}
                checked={selected === String(idx)}
                onChange={handleChange}
              />
              <Typography>{label}</Typography>
            </Box>
          ))}
        </RadioGroup>
      </FormControl>

      {showSupportingDoc && (
        <Box sx={{ mt: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <Typography variant="body2">{t("Supporting Document")}</Typography>
            <HelpTooltip title={helpText} />
          </Box>

          <SupportingDocument
            disabled={disabled}
            QuestionId={questionId}
            nameFile={`${name}[0].documents.fileId`}
            namepreviewUrl={`${name}[0].documents.previewUrl`}
            namePurpose={`${name}[0].documents.purpose`}
            acceptedFileTypes={accept}
            maxFileSizeMB={10}
            fullWidth
            title={t("Choose a file")}
            placeholder={t("Choose a file")}
          />
        </Box>
      )}
    </>
  );
};

export default RadioWithSupportDoc;
