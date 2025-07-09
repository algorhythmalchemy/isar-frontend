import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

const GlobalSectionHeader = ({ title }) => {
  const { t } = useTranslation();
  return (
    <Box
      sx={{
        backgroundColor: "#e3e8f1", // light bluish-gray background
        borderRadius: "6px",
        padding: "8px 16px",
        marginBottom: 2,
      }}
    >
      <Typography variant="body1" sx={{ color: "#1a2a56", fontWeight: 500 }}>
        {t(title)}
      </Typography>
    </Box>
  );
};

export default GlobalSectionHeader;
