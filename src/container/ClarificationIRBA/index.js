import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useState } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import IrbaTable from "./IrbaTable";
import IrbaTableCompleted from "./irbaTableCompleted";
import Divider from "@mui/material/Divider";

export default function ClarificationIRBA() {
  const { t } = useTranslation();
  const [showCompleted, setShowCompleted] = useState(false);

  return (
    <Box>
      <Grid container spacing={1}>
        <Grid size={{ xs: 11, sm: 12, md: 12 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h5" color="#8E8E8E">
              {t("List of assigned institutes (IRBA)")}
            </Typography>
            {showCompleted === false && (
              <Button
                size="large"
                sx={{ textTransform: "none", borderRadius: 2 }}
                variant="outlined"
                color="primary"
                onClick={() => setShowCompleted((prev) => !prev)}
              >
                {showCompleted ? t("Hide Completed") : t("View Completed")}
              </Button>
            )}
          </Box>
        </Grid>{" "}
        <Grid size={12} mb={2}>
          <IrbaTable />
        </Grid>
        {showCompleted && (
          <Grid size={{ xs: 11, sm: 12, md: 12 }}>
            <Divider />
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mt={2}
            >
              <Typography variant="h5" color="#8E8E8E">
                {" "}
                {t("List of completed institutes (IRBA)")}
              </Typography>
              {showCompleted === true && (
                <Button
                  size="large"
                  sx={{ textTransform: "none", borderRadius: 2 }}
                  variant="outlined"
                  color="primary"
                  onClick={() => setShowCompleted((prev) => !prev)}
                >
                  {showCompleted ? t("Hide Completed") : t("View Completed")}
                </Button>
              )}
            </Box>
          </Grid>
        )}{" "}
        {showCompleted && (
          <Grid size={12}>
            <IrbaTableCompleted />
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
