import { Box, Typography } from "@mui/material";
import { useState } from "react";
import QualityInput from "./QUALITYINPUT/QualityFormContainer";

function QualityAttributeFrameworkPage() {
  return (
    <Box>
      <Typography
        sx={{
          color: "#8E8E8E",
          fontSize: "22px",
        }}
      >
        Attributes of Quality (AoQ)
      </Typography>
      <QualityInput />
    </Box>
  );
}

export default QualityAttributeFrameworkPage;
