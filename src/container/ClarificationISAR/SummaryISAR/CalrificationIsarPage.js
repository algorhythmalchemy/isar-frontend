import React, { useEffect, useState } from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Box from "@mui/system/Box";
import { useAuth } from "@/context/AuthContext";
import { getIsarHeiResponse, getIsarHeiSummary } from "@/lib/axiosApiServices";
import Grid from "@mui/system/Grid";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setStep } from "@/store/isarQualitySlice";
import UniversityForm from "../UniversityForm/General";
import AffiliateGeneral from "../CollegeAffiliationForm/General/QualityAttributeFramework";
import AutonomousGeneralClarification from "../CollegeAutomation/General/QualityAttributeFramework";
import { setCollegeAFCStep } from "@/store/isarAFCSlice";
import { setCollegeATCStep } from "@/store/isarATCSlice";

function CalrificationIsarPage() {
  const router = useRouter();
  const { section, field } = router.query;
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { userInfo, instituteData } = useAuth();
  const [heiData, setHeiData] = useState({});
  console.log(instituteData);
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
    dispatch(setStep(section - 1));
    dispatch(setCollegeATCStep(section - 1));
    dispatch(setCollegeAFCStep(section - 1));
  }, []);

  return (
    <Grid container direction={"column"}>
      <Grid item>
        <Box p={3}>
          <Typography variant="h4" gutterBottom>
            ISAR Clarification
          </Typography>
          <Divider />

          {instituteData?.institutionType === "College" ? (
            instituteData?.subCategory === "Autonomous College" ? (
              <AutonomousGeneralClarification
                disabled={false}
                data={heiData}
                SectinKey={section}
                FieldId={field}
              />
            ) : (
              <AffiliateGeneral
                disabled={false}
                data={heiData}
                SectinKey={section}
                FieldId={field}
              />
            )
          ) : (
            <UniversityForm
              disabled={false}
              data={heiData}
              SectinKey={section}
              FieldId={field}
            />
          )}
        </Box>
      </Grid>
    </Grid>
  );
}

export default CalrificationIsarPage;
