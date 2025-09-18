import { Box, Button, Typography } from "@mui/material";
import QualityInput from "./QUALITYINPUT/QualityFormContainer";
import { useTranslation } from "react-i18next";

function QAFU() {
  const { t } = useTranslation();
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginLeft: "20px",
          marginRight: "20px",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("Main Questions")}
        </Typography>
        <Button
          variant="contained"
          onClick={() => {
            router.push("/isar/university/extendedprofile/");
          }}
        >
          Go Back
        </Button>
      </Box>

      <Box>
        <QualityInput />
      </Box>
    </Box>
  );
}

export default QAFU;
