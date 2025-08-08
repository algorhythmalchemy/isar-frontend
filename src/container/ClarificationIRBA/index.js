import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React from "react";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import ManageIrbaTable from "./manageIrbaTable";

export default function ClarificationIRBA() {
  const { t } = useTranslation();
  return (
    <Box>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Typography variant="h4">{t("IRBA List")}</Typography>
        </Grid>
        <Grid size={12}>
          <ManageIrbaTable />
        </Grid>
      </Grid>
    </Box>
  );
}
