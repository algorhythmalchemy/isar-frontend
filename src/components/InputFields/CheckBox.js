import React, { useRef, useState } from "react";
import { getIn, useFormikContext } from "formik";
import {
  FormControl,
  FormHelperText,
  FormControlLabel,
  Checkbox,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Typography,
  Button,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";
import {
  PreviewFilePdf,
  uploadFile,
  uploadExcelFile,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";
import { useTranslation } from "react-i18next";

/**
 * Updated component to accept `options` as an array of objects:
 *   { optionId: number|string, optionText: string }
 *
 * Formik field at `values[name]` is an array of objects:
 *   { optionId, documents: { purpose, fileId, previewUrl?, uploaded, questionId, optionId } }
 */
function MultiSelectCheckboxField({
  QuestionId,
  name,
  options = [],
  otherDetailsName,
  disabled = false,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
}) {
  const { values, setFieldValue, touched, errors } = useFormikContext();
  const { t } = useTranslation();

  // Normalize the Formik value (array of selected items)
  const raw = getIn(values, name) || [];
  const selected = (raw || [])
    .filter((item) => item != null && item.optionId != null)
    .filter(
      (item, idx, arr) =>
        idx === arr.findIndex((other) => other.optionId == item.optionId)
    );

  // Normalize incoming options to objects with optionId & optionText
  const normalizedOptions = (options || []).map((opt, i) => {
    if (typeof opt === "string") return { optionId: i, optionText: opt };
    return {
      optionId: opt?.optionId ?? i,
      optionText: opt?.optionText ?? String(opt),
    };
  });

  const arrayTouched = getIn(touched, name) || [];
  const arrayErrors = getIn(errors, name) || [];

  const inputRefs = useRef({});
  const [fileObjs, setFileObjs] = useState({}); // keyed by optionId
  const [fileTypes, setFileTypes] = useState({});
  const [messages, setMessages] = useState({});
  const [disabledUpload, setDisabledUpload] = useState({});

  const handleToggle = (purpose, optionId) => {
    setMessages((m) => ({
      ...m,
      [optionId]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
    }));

    const exists = selected.some((item) => item.optionId == optionId);
    let updated;
    if (exists) {
      updated = selected.filter((item) => item.optionId != optionId);
    } else {
      updated = [
        ...selected,
        {
          optionId,
          documents: {
            purpose,
            fileId: null,
            previewUrl: "",
            uploaded: false,
            questionId: QuestionId,
            optionId,
          },
        },
      ];
    }

    setFieldValue(name, updated);
  };

  const handleFileChange = (optionId, e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    // Validate size
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setMessages((m) => ({
        ...m,
        [optionId]: "Please upload a file below 5 MB.",
      }));
      return;
    }

    // Determine type
    const type =
      file.type === "application/pdf"
        ? "pdf"
        : [
            "application/vnd.ms-excel",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          ].includes(file.type)
        ? "excel"
        : null;
    if (!type) {
      setMessages((m) => ({
        ...m,
        [optionId]: "Only PDF or Excel files are allowed.",
      }));
      return;
    }

    setFileObjs((f) => ({ ...f, [optionId]: file }));
    setFileTypes((f) => ({ ...f, [optionId]: type }));
    setMessages((m) => ({
      ...m,
      [optionId]: "Click upload icon to finalize upload.",
    }));

    // Update Formik entry temporarily so UI shows filename
    setFieldValue(
      name,
      selected.map((item) =>
        item.optionId == optionId
          ? { ...item, documents: { ...item.documents, fileId: file } }
          : item
      )
    );
  };

  const handleUploadClick = async (e, optionId) => {
    e.stopPropagation();
    const file = fileObjs[optionId];
    if (!file) {
      setMessages((m) => ({ ...m, [optionId]: "Please select a file first." }));
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "mediaPurpose",
      `supporting document ${QuestionId}-${optionId}`
    );

    try {
      let res;
      if (fileTypes[optionId] === "excel") {
        res = await uploadExcelFile(formData);
      } else {
        res = await uploadFile(formData);
      }
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [optionId]: "File uploaded successfully." }));
      setDisabledUpload((d) => ({ ...d, [optionId]: true }));

      // Update Formik with returned IDs
      setFieldValue(
        name,
        selected.map((item) =>
          item.optionId == optionId
            ? {
                ...item,
                documents: {
                  ...item.documents,
                  fileId: mediaId,
                  previewUrl,
                  uploaded: true,
                },
              }
            : item
        )
      );
    } catch (err) {
      console.error(err);
      setMessages((m) => ({
        ...m,
        [optionId]: "Upload failed. Please try again.",
      }));
    }
  };

  const handleViewFile = async (e, optionId) => {
    e.preventDefault();
    const entryList = getIn(values, name) || [];
    const entry = entryList.find((item) => item.optionId == optionId);
    const mediaId = entry?.documents?.fileId;
    if (!mediaId) {
      alert("Invalid file reference.");
      return;
    }
    try {
      const result = await PreviewFilePdf(String(mediaId));
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else {
        alert("File not available for preview.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to preview file.");
    }
  };

  const handleClear = (optionId) => {
    setFileObjs((f) => {
      const c = { ...f };
      delete c[optionId];
      return c;
    });
    setFileTypes((f) => {
      const c = { ...f };
      delete c[optionId];
      return c;
    });
    setDisabledUpload((d) => ({ ...d, [optionId]: false }));
    setMessages((m) => ({
      ...m,
      [optionId]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
    }));

    // Clear in Formik
    setFieldValue(
      name,
      selected.map((item) =>
        item.optionId == optionId
          ? {
              ...item,
              documents: {
                ...item.documents,
                fileId: null,
                previewUrl: "",
                uploaded: false,
              },
            }
          : item
      )
    );
  };

  const openFileDialog = (optionId) => inputRefs.current[optionId]?.click();

  return (
    <FormControl
      component="fieldset"
      error={Boolean(arrayTouched && typeof arrayErrors === "string")}
      sx={{ color: "#7A7A7A" }}
    >
      {arrayTouched && typeof arrayErrors === "string" && (
        <FormHelperText sx={{ mb: 1 }}>{arrayErrors}</FormHelperText>
      )}

      {normalizedOptions.map(({ optionId, optionText }) => {
        const entry = selected.find((item) => item.optionId == optionId);
        const isSelected = Boolean(entry);
        const file = fileObjs[optionId];
        const displayName = file?.name || "";
        const previewUrl = entry?.documents?.previewUrl;
        const selectedIndex = selected.findIndex(
          (item) => item.optionId == optionId
        );
        const fieldName = `${name}[${selectedIndex}].documents.fileId`;
        const touchedField = getIn(touched, fieldName);
        const errorField = getIn(errors, fieldName);

        return (
          <Box key={String(optionId)} sx={{ mb: 2 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={isSelected}
                  onChange={() => handleToggle(optionText, optionId)}
                  disabled={disabled}
                />
              }
              label={optionText}
            />

            {isSelected && (
              <Box width="100%">
                {previewUrl ? (
                  <Box display="flex" gap={2}>
                    <Button
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={(e) => handleViewFile(e, optionId)}
                    >
                      {t("View_File")}
                    </Button>
                    <Button
                      disabled={disabled}
                      variant="text"
                      startIcon={<ClearIcon />}
                      onClick={() => handleClear(optionId)}
                    >
                      {t("Remove")}
                    </Button>
                  </Box>
                ) : (
                  <>
                    <input
                      type="file"
                      accept={acceptedFileTypes}
                      ref={(el) => (inputRefs.current[optionId] = el)}
                      style={{ display: "none" }}
                      onChange={(e) => handleFileChange(optionId, e)}
                      disabled={disabledUpload[optionId] || disabled}
                    />

                    <TextField
                      disabled={disabled}
                      name={fieldName}
                      label={`Upload document for ${optionText}`}
                      variant="outlined"
                      margin="normal"
                      fullWidth
                      value={displayName}
                      onClick={() => openFileDialog(optionId)}
                      error={Boolean(touchedField && errorField)}
                      helperText={touchedField && errorField}
                      InputProps={{
                        readOnly: true,
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={(e) => handleUploadClick(e, optionId)}
                              disabled={disabledUpload[optionId]}
                              sx={{ color: "#162F6A" }}
                            >
                              <CloudUploadIcon />
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        cursor: "pointer",
                        "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                      }}
                    />

                    {messages[optionId] && (
                      <Typography variant="body2" color="error">
                        {messages[optionId]}
                      </Typography>
                    )}
                  </>
                )}

                {optionText === "Any other, please specify" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}
              </Box>
            )}
          </Box>
        );
      })}
    </FormControl>
  );
}

export default MultiSelectCheckboxField;
