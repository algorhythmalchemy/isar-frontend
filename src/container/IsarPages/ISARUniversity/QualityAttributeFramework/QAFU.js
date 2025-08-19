import { Box, Typography } from "@mui/material";
import QualityInput from "./QUALITYINPUT/QualityFormContainer";
import { useTranslation } from "react-i18next";

function QAFU() {
  const { t } = useTranslation();
  return (
    <Box>
      <Typography
        sx={{
          color: "#8E8E8E",
          fontSize: "22px",
        }}
      >
        {t("Attributes of Quality (AoQ)")}
      </Typography>
      <Box>
        <QualityInput />
      </Box>
    </Box>
  );
}

export default QAFU;
