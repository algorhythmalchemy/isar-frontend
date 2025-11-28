import React, { useEffect, useState } from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Box from "@mui/system/Box";
import { useAuth } from "@/context/AuthContext";
import {
  getIsarHeiResponse,
  getIsarHeiStatus,
  getIsarHeiSummary,
} from "@/lib/axiosApiServices";
import Grid from "@mui/system/Grid";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setStep } from "@/store/isarQualitySlice";

import UniversityForm from "../UniversityForm/General";
import HealthScienceU from "../UniversityForm/HealthScience";
import LegalEducationU from "../UniversityForm/LegalEducation";
import MultidiscplinaryU from "../UniversityForm/Multidiscplinary";
import ResearchIntensiveU from "../UniversityForm/ResearchIntensive";
import RuralAndRemoteU from "../UniversityForm/RuralAndRemote";
import SkillIntensiveU from "../UniversityForm/SkillIntensive";
import TeachingIntensiveU from "../UniversityForm/TeachingIntensive";
import CommunityEngagementU from "../UniversityForm/CommunityEngagement";

import AffiliateGeneral from "../CollegeAffiliationForm/General/QualityAttributeFramework";
import AutonomousGeneralClarification from "../CollegeAutomation/General/QualityAttributeFramework";

import { setCollegeAFCStep } from "@/store/isarAFCSlice";
import { setCollegeATCStep } from "@/store/isarATCSlice";
import { UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";

function CalrificationIsarPage() {
  const router = useRouter();
  const { section, field } = router.query;

  const [globalStatus, setGlobalStatus] = useState(true);
  const [heiData, setHeiData] = useState({});

  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { userInfo, instituteData } = useAuth();

  const InstId = userInfo?.instituteId;

  // Mapping for university subcategory → component
  const universityComponents = {
    [UNIVERSITY_SOB.HEALTH_SCIENCE]: HealthScienceU,
    [UNIVERSITY_SOB.SKILL_INTENSIVE]: SkillIntensiveU,
    [UNIVERSITY_SOB.LEGAL_EDUCATION]: LegalEducationU,
    [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: ResearchIntensiveU,
    [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: CommunityEngagementU,
    [UNIVERSITY_SOB.TEACHING_INTENSIVE]: TeachingIntensiveU,
    [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
      MultidiscplinaryU,
    [UNIVERSITY_SOB.RURAL_AND_REMOTE]: RuralAndRemoteU,
  };

  // Fetch HEI data
  const getDataCalrificationHei = async () => {
    try {
      const res = await getIsarHeiResponse(userInfo?.instituteId);
      setHeiData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Fetch summary data
  const getSummaryData = async () => {
    try {
      await getIsarHeiSummary(userInfo?.instituteId);
    } catch (error) {
      console.error(error);
    }
  };

  // Fetch global status
  const getGlobalStatus = async () => {
    try {
      const res = await getIsarHeiStatus(InstId);

      if (res?.data?.status === "hei-clarification-inprogress") {
        setGlobalStatus(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getDataCalrificationHei();
    getSummaryData();
    getGlobalStatus();

    dispatch(setStep(section));
    dispatch(setCollegeATCStep(section));
    dispatch(setCollegeAFCStep(section));
  }, []);

  // ✔ Render correct University form
  const renderUniversityForm = () => {
    const Component =
      universityComponents[instituteData?.subCategory] || UniversityForm;

    return (
      <Component
        disabled={globalStatus}
        data={heiData}
        SectinKey={section}
        FieldId={field}
      />
    );
  };

  // ✔ Render correct College form
  const renderCollegeForm = () => {
    const isAffiliate = instituteData?.subCategory === UNIVERSITY_SOB.AFFILIATE;

    const Component = isAffiliate
      ? AffiliateGeneral
      : AutonomousGeneralClarification;

    return (
      <Component
        disabled={globalStatus}
        data={heiData}
        SectinKey={section}
        FieldId={field}
      />
    );
  };

  // ---------------------------------------------------------------
  // ✔ Final render — returns UnauthorizedComponent instead of null
  // ---------------------------------------------------------------
  const renderComponent = () => {
    if (instituteData?.institutionType === "unversity") {
      return renderUniversityForm();
    }

    if (instituteData?.institutionType === "College") {
      return renderCollegeForm();
    }
    router.push(routes?.UNAUTHORIZED); // 🔥 No NULL — Always returns a component
  };

  return (
    <Grid container direction={"column"}>
      <Grid item>
        <Box p={3}>
          <Typography variant="h4" gutterBottom>
            ISAR Clarification
          </Typography>
          <Divider />

          {renderComponent()}
        </Box>
      </Grid>
    </Grid>
  );
}

export default CalrificationIsarPage;
