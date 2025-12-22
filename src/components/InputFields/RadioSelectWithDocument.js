import React, { useRef, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";

import { getIn, useFormikContext } from "formik";
import { useTranslation } from "react-i18next";

import {
  PreviewFilePdf,
  uploadFile,
  uploadExcelFile,
} from "@/container/IsarPages/ISARAPIServices";
import CircularProgress from "@mui/material/CircularProgress";

const RadioSelectWithDocument = ({
  QuestionId,
  name,
  options = [],
  otherDetailsName,
  disabled = false,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
  skipDocumentForIndex = [],
}) => {
  const { values, setFieldValue, touched, errors } = useFormikContext();
  const { t } = useTranslation();

  const selectedData = getIn(values, name) || null;
  const selectedOptionId = selectedData?.optionId ?? null;

  // ✅ READ optionId-level touched & error
  const optionTouched = getIn(touched, `${name}.optionId`);
  const optionError = getIn(errors, `${name}.optionId`);

  const inputRef = useRef(null);
  const [fileObj, setFileObj] = useState(null);
  const [fileType, setFileType] = useState(null);
  const [message, setMessage] = useState(
    `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`
  );
  const [disabledUpload, setDisabledUpload] = useState(false);

  // ---------- UPDATED handleRadioChange ----------
  const handleRadioChange = (purpose, idx) => {
    setMessage(`Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`);
    setFileObj(null);
    setFileType(null);
    setDisabledUpload(false);

    // Build default documents object (common shape)
    const defaultDocuments = {
      purpose,
      fileId: "", // empty string instead of null
      previewUrl: "",
      uploaded: false,
      questionId: QuestionId,
      optionId: idx,
      documentType: "", // new field to indicate type (pdf/excel/etc)
    };

    // If this option is in skip list, still set the documents object (not null)
    if (skipDocumentForIndex.includes(idx)) {
      setFieldValue(name, {
        optionId: idx,
        documents: defaultDocuments,
      });
      return;
    }

    // Otherwise normal document setup (same default until file is attached)
    setFieldValue(name, {
      optionId: idx,
      documents: defaultDocuments,
    });
  };

  // ---------- UPDATED handleFileChange (defensive) ----------
  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    // Validate size
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setMessage("Please upload a file below 5 MB.");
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
      setMessage("Only PDF or Excel files are allowed.");
      return;
    }

    setFileObj(file);
    setFileType(type);
    setMessage("Click upload icon to finalize upload.");

    // Defensive: if selectedData is null, create a default structure
    const base = selectedData || { optionId: null, documents: {} };

    setFieldValue(name, {
      ...base,
      documents: {
        ...base.documents,
        fileId: file, // temporary local file reference; final will be mediaId
        documentType: type,
        uploaded: false,
      },
    });
  };

  const handleUploadClick = async (e) => {
    e.stopPropagation();
    if (!fileObj) {
      setMessage("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", fileObj);
    // use the optionId present in the Formik state (fallback to selectedOptionId)
    const currentOption = getIn(values, name)?.optionId ?? selectedOptionId;
    formData.append(
      "mediaPurpose",
      `supporting document ${QuestionId}-${currentOption}`
    );

    try {
      let res;
      setDisabledUpload(true);
      if (fileType === "excel") {
        res = await uploadExcelFile(formData);
      } else {
        res = await uploadFile(formData);
      }
      const { mediaId, previewUrl } = res.data;
      setMessage("File uploaded successfully.");
      setDisabledUpload(true);

      // Update Formik with returned IDs (preserve other doc fields)
      const base = getIn(values, name) || {
        optionId: currentOption,
        documents: {},
      };
      setFieldValue(name, {
        ...base,
        documents: {
          ...base.documents,
          fileId: mediaId,
          previewUrl,
          uploaded: true,
          documentType: fileType,
        },
      });
    } catch (err) {
      console.error(err);
      setMessage("Upload failed. Please try again.");
      setDisabledUpload(false);
    }
  };

  const handleViewFile = async (e) => {
    e.preventDefault();
    const mediaId = getIn(values, `${name}.documents.fileId`);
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

  // ---------- UPDATED handleClear ----------
  const handleClear = () => {
    setFileObj(null);
    setFileType(null);
    setDisabledUpload(false);
    setMessage(`Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`);

    // Clear file in Formik but keep the option selected and keep document shape
    const base = getIn(values, name) || {
      optionId: selectedOptionId,
      documents: {},
    };
    setFieldValue(name, {
      ...base,
      documents: {
        ...base.documents,
        fileId: "",
        previewUrl: "",
        uploaded: false,
        documentType: "",
      },
    });
  };

  const openFileDialog = () => inputRef.current?.click();

  const displayName = fileObj?.name || "";
  const previewUrl = getIn(values, `${name}.documents.previewUrl`);
  const docFieldName = `${name}.documents.fileId`;
  const touchedField = getIn(touched, docFieldName);
  const errorField = getIn(errors, docFieldName);

  return (
    <FormControl
      component="fieldset"
      error={Boolean(optionTouched && optionError)} // ✅ FIXED
      sx={{ color: "#7A7A7A", width: "100%" }}
    >
      {optionTouched && optionError && (
        <FormHelperText sx={{ mb: 1 }}>{optionError}</FormHelperText>
      )}

      <RadioGroup
        name={name}
        value={selectedOptionId ?? ""}
        onChange={(e) => {
          const idx = parseInt(e.target.value);
          const purpose = options[idx];
          handleRadioChange(purpose, idx);
        }}
      >
        {options.map((purpose, idx) => {
          const isSelected =
            (getIn(values, `${name}.optionId`) ?? selectedOptionId) === idx;

          return (
            <Box key={idx} sx={{ mb: 2 }}>
              <FormControlLabel
                value={idx}
                control={<Radio disabled={disabled} />}
                label={purpose}
              />
              {isSelected && (
                <Box width="100%" sx={{ ml: 4 }}>
                  {/* Only show upload if not in skipDocumentForIndex */}
                  {!skipDocumentForIndex.includes(idx) && (
                    <>
                      {previewUrl ? (
                        <Box display="flex" gap={2}>
                          <Button
                            variant="outlined"
                            startIcon={<VisibilityIcon />}
                            onClick={handleViewFile}
                          >
                            {t("View_File")}
                          </Button>
                          <Button
                            disabled={disabled}
                            variant="text"
                            startIcon={<ClearIcon />}
                            onClick={handleClear}
                          >
                            {t("Remove")}
                          </Button>
                        </Box>
                      ) : (
                        <>
                          <input
                            type="file"
                            accept={acceptedFileTypes}
                            ref={inputRef}
                            style={{ display: "none" }}
                            onChange={handleFileChange}
                            disabled={disabledUpload || disabled}
                          />
                          <TextField
                            disabled={disabled}
                            name={docFieldName}
                            label={`Upload document for ${purpose}`}
                            variant="outlined"
                            margin="normal"
                            fullWidth
                            value={displayName}
                            onClick={openFileDialog}
                            error={Boolean(touchedField && errorField)}
                            helperText={touchedField && errorField}
                            InputProps={{
                              readOnly: true,
                              endAdornment: (
                                <InputAdornment position="end">
                                  <IconButton
                                    onClick={handleUploadClick}
                                    disabled={disabledUpload}
                                    sx={{ color: "#162F6A" }}
                                  >
                                    {disabledUpload ? (
                                      <CircularProgress size={20} />
                                    ) : (
                                      <CloudUploadIcon />
                                    )}
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                            sx={{
                              cursor: "pointer",
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                              },
                            }}
                          />
                          {message && (
                            <Typography variant="body2" color="error">
                              {message}
                            </Typography>
                          )}
                        </>
                      )}
                    </>
                  )}

                  {/* "Any other, please specify" case stays unchanged */}
                  {purpose === "Any other, please specify" &&
                    otherDetailsName && (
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
      </RadioGroup>
    </FormControl>
  );
};

export default RadioSelectWithDocument;
