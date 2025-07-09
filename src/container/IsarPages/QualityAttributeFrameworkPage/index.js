import { Box, Typography } from "@mui/material";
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
      <Box>
        <QualityInput />
      </Box>
    </Box>
  );
}

export default QualityAttributeFrameworkPage;
