import React, { useEffect, useState } from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Box from "@mui/system/Box";
import UniversityForm from "../UniversityForm";
import { useAuth } from "@/context/AuthContext";
import { getIsarHeiResponse, getIsarHeiSummary } from "@/lib/axiosApiServices";
import Grid from "@mui/system/Grid";
import { useTranslation } from "react-i18next";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import Paper from "@mui/material/Paper";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Button from "@mui/material/Button";
import { object } from "prop-types";

function CalrificationIsarPage() {
  const { t } = useTranslation();

  const [initialValues, setInitialValues] = useState({});

  const { userInfo } = useAuth();

  const [heiData, setHeiData] = useState({});

  const getDataCalrificationHei = async () => {
    try {
      const res = await getIsarHeiResponse(userInfo?.instituteId);
      setHeiData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getSummaryData = async () => {
    try {
      const res = await getIsarHeiSummary(userInfo?.instituteId);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getDataCalrificationHei();
    getSummaryData();
  }, []);

  return (
    <Grid container direction={"column"}>
      <Grid item>
        <Box p={3}>
          <Typography variant="h4" gutterBottom>
            ISAR Clarification
          </Typography>
          <Divider />
          <UniversityForm
            disabled={false}
            data={heiData}
            InitialValues={initialValues}
          />
        </Box>
      </Grid>
    </Grid>
  );
}

export default CalrificationIsarPage;
