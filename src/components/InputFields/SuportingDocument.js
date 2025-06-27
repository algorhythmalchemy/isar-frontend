import React, { useRef, useState } from "react";
import { Box, TextField, IconButton, InputAdornment } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useFormikContext } from "formik";

const SuportingDocument = ({ nameDesc, nameFile }) => {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const { setFieldValue, values, errors, touched } = useFormikContext();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // 1️⃣ Tell Formik to store the actual File
      setFieldValue(fileFieldName, file);

      // 2️⃣ Store the file name locally so we can show it
      setFileName(file.name);
    }
  };

  const handleClickUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <Box display="flex" gap={2}>
      {/* ——— Description TextField ——— */}
      <TextField
        name={nameDesc}
        label="File Description"
        variant="outlined"
        fullWidth
        margin="normal"
       
        onChange={(e) => setFieldValue(nameDesc, e.target.value)}
        error={Boolean(touched[nameDesc] && errors[nameDesc])}
        helperText={touched[nameDesc] && errors[nameDesc]}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
          },
        }}
      />

      {/* ——— File upload Button/TextField ——— */}
      <Box width="100%">
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        <TextField
          name={nameFile}
          label="Upload File"
          variant="outlined"
          fullWidth
          margin="normal"
          value={fileName}
          onClick={handleClickUpload}
          error={Boolean(touched[nameFile] && errors[nameFile])}
          helperText={touched[nameFile] && errors[nameFile]}
          InputProps={{
            readOnly: true,
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleClickUpload}>
                  <CloudUploadIcon />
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
      </Box>
    </Box>
  );
};

export default SuportingDocument;
