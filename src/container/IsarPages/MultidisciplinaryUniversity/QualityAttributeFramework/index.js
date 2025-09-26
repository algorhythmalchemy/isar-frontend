import React from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";

import QualityInput from "./QUALITYINPUT/QualityFormContainer";

import routes from "@/utils/routes";

function QAFMLTU() {
  const { t } = useTranslation();
  const router = useRouter();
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
        {/* <Button
          variant="contained"
          onClick={() => {
            router.push(routes?.ISAR_MLT_UNIVERSITY_EXTENDED_PROFILE);
          }}
        >
          {t("Go Back")}
        </Button> */}
      </Box>
      <Typography
        variant="body1"
        style={{
          color: "red",
          marginLeft: "20px",
          marginRight: "20px",
        }}
      >
        <b>Note:</b>
        The form does not need to be completed in a single session. You may log
        in at a later time to continue your submission as information becomes
        available.
      </Typography>
      <Box>
        <QualityInput />
      </Box>
    </Box>
  );
}

export default QAFMLTU;
