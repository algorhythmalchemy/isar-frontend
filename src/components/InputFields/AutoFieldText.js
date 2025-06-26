

import { Box, TextField, Typography } from "@mui/material";
import { useFormikContext } from "formik";
import React from "react";

function AutoFieldText({ name, value, label }) {
  const { setFieldValue } = useFormikContext();
  return (
    <Box sx={{
     display:'flex'
    }}>
     <TextField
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
         width:"220px",
        "& .MuiOutlinedInput-root": {
          borderRadius: "10px",
        },
      }}
       onChange={(e) => setFieldValue(name, e.target.value)}
      
    />
    <Typography sx={{
        color:"#162F6A",
        opacity:"20%",
alignSelf:"center"    }}>(Auto-calculated value based on the formula)</Typography></Box>
   
  );
}

export default AutoFieldText;
