import React from "react";
import { Box, TextField, Typography } from "@mui/material";
import { useFormikContext } from "formik";

function AutoFieldText({ name, value, label }) {
  const { setFieldValue } = useFormikContext();
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1,
      }}
    >
      {/* <TextField
        name={name}
        value={value}
        label={label}
        variant="outlined"
        fullWidth
        margin="normal"
        slotProps={{
          input: {
            readOnly: false,
          },
        }}
        sx={{
          width: "220px",
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
          },
        }}
        onChange={(e) => setFieldValue(name, e.target.value)}
        disabled={true}
      /> */}
      <Typography
        sx={{
          color: "#162F6A",
          opacity: "20%",
          alignSelf: "center",
          marginTop: "10px",
        }}
      >
        (Auto-calculated value based on the formula)
      </Typography>
    </Box>
  );
}

export default AutoFieldText;
