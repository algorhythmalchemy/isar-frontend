import React, { useRef, useState } from "react";
import {
  Box,
  TextField,
  IconButton,
  InputAdornment,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const SupportingDocument = () => {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("Selected file:", file);
      setFileName(file.name);
    }
  };

  const handleClickUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <Box display="flex" gap={2}>
      {/* File Description Field */}
      <TextField
        label="File Description"
        variant="outlined"
        fullWidth
        margin="normal"
        slotProps={{
          input: {
            readOnly: false,
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
          },
        }}
      />

      {/* Upload File Field */}
      <Box width="100%">
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        <TextField
          label="Upload File"
          variant="outlined"
          fullWidth
          margin="normal"
          value={fileName}
          onClick={handleClickUpload}
          slotProps={{
            input: {
              readOnly: true,
              style: { cursor: "pointer" },
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleClickUpload}>
                  <CloudUploadIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
            },
          }}
        />
      </Box>
    </Box>
  );
};

export default SupportingDocument;
