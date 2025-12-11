import React, { useEffect, useState } from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";

import { useAuth } from "@/context/AuthContext";
import {
  getIsarHeiResponse,
  getIsarHeiStatus,
  getIsarHeiSummary,
} from "@/lib/axiosApiServices";

import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";

import { setStep } from "@/store/isarQualitySlice";
import { setCollegeAFCStep } from "@/store/isarAFCSlice";
import { setCollegeATCStep } from "@/store/isarATCSlice";

import { UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";

// University Forms
import UniversityForm from "../UniversityForm/General";
import HealthScienceU from "../UniversityForm/HealthScience";
import LegalEducationU from "../UniversityForm/LegalEducation";
import MultidiscplinaryU from "../UniversityForm/Multidiscplinary";
import ResearchIntensiveU from "../UniversityForm/ResearchIntensive";
import RuralAndRemoteU from "../UniversityForm/RuralAndRemote";
import SkillIntensiveU from "../UniversityForm/SkillIntensive";
import TeachingIntensiveU from "../UniversityForm/TeachingIntensive";
import CommunityEngagementU from "../UniversityForm/CommunityEngagement";
// College Forms
import AffiliateGeneral from "../CollegeAffiliationForm/General";
import AutonomousGeneralClarification from "../CollegeAutomation/General";
import LegalEducationAFC from "../CollegeAffiliationForm/LegalEducation";
import TeacherEducationAFC from "../CollegeAffiliationForm/TeacherEducation";
import HealthScienceAFC from "../CollegeAffiliationForm/HealthScience";
import CommunityEngagementAFC from "../CollegeAffiliationForm/CommunityEngagement";
import TeachingIntensiveAFC from "../CollegeAffiliationForm/TeachingIntensive";
import RuralRemoteLocationAFC from "../CollegeAffiliationForm/RuralRemoteLocationAffiliatedCollege";
import ResearchIntensiveAFC from "../CollegeAffiliationForm/ResearchIntensive";
import MultiDisciplinaryEducationResearchIntensiveAFC from "../CollegeAffiliationForm/MultiDisciplinaryEducationResearchIntensive";
import CommunityEngagementATC from "../CollegeAutomation/CommunityEngagement";
import MultidisciplinaryEducationATC from "../CollegeAutomation/MultidisciplinaryEducation";
import TeachingIntensiveATC from "../CollegeAutomation/TeachingIntensive/index.js";
import ResearchIntensiveATC from "../CollegeAutomation/ResearchIntensive";
import RuralAndRemote from "../CollegeAutomation/RuralAndRemote";

function ClarificationIsarPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { userInfo, instituteData } = useAuth();

  const { section, field } = router.query;
  const InstId = userInfo?.instituteId;

  const [globalStatus, setGlobalStatus] = useState(true);
  const [heiData, setHeiData] = useState({});

  // Mapping for university components
  const universityComponents = {
    [UNIVERSITY_SOB.HEALTH_SCIENCE]: HealthScienceU,
    [UNIVERSITY_SOB.SKILL_INTENSIVE]: SkillIntensiveU,
    [UNIVERSITY_SOB.LEGAL_EDUCATION]: LegalEducationU,
    [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: ResearchIntensiveU,
    [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: CommunityEngagementU,
    [UNIVERSITY_SOB.TEACHING_INTENSIVE]: TeachingIntensiveU,
    [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
      MultidiscplinaryU,
    [UNIVERSITY_SOB.RURAL_AND_REMOTE_LOCATION]: RuralAndRemoteU,
  };

  const AffiliatedCollegeComponents = {
    "legal education": LegalEducationAFC,
    general: AffiliateGeneral,
    "teacher education": TeacherEducationAFC,
    "health science": HealthScienceAFC,
    "community engagement and service": CommunityEngagementAFC,
    "teaching intensive": TeachingIntensiveAFC,
    "rural and remote location": RuralRemoteLocationAFC,
    "research intensive": ResearchIntensiveAFC,
    "multi disciplinary education and research intensive":
      MultiDisciplinaryEducationResearchIntensiveAFC,
  };

  // COLLEGE (AUTONOMOUS / STANDALONE) ROUTE MAP
  const AutonomousCollegeComponents = {
    general: AutonomousGeneralClarification,
    "community engagement and service": CommunityEngagementATC,
    "teaching intensive": TeachingIntensiveATC,
    "multi disciplinary education and research intensive":
      MultidisciplinaryEducationATC,
    "research intensive": ResearchIntensiveATC,
    "rural and remote location": RuralAndRemote,
  };

  // Fetch HEI data
  const getDataClarificationHei = async () => {
    try {
      const res = await getIsarHeiResponse(InstId);
      setHeiData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Fetch summary
  const getSummaryData = async () => {
    try {
      await getIsarHeiSummary(InstId);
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
    getDataClarificationHei();
    getSummaryData();
    getGlobalStatus();

    if (section) {
      dispatch(setStep(section));
      dispatch(setCollegeATCStep(section));
      dispatch(setCollegeAFCStep(section));
    }
  }, [section]);

  // University Form Render
  const renderUniversityForm = () => {
    const disciplineKey =
      instituteData?.instituteDiscipline?.toLowerCase() ?? "";

    const Component = universityComponents[disciplineKey] || UniversityForm;

    return (
      <Component
        disabled={globalStatus}
        data={heiData}
        SectinKey={section}
        FieldId={field}
      />
    );
  };

  // College Form Render
  const renderCollegeForm = () => {
    const subCategory = instituteData?.subCategory?.toLowerCase() ?? "";
    const disciplineKey =
      instituteData?.instituteDiscipline?.toLowerCase() ?? "";

    const isAffiliate = subCategory === "affiliated college";

    const Component = isAffiliate
      ? AffiliatedCollegeComponents[disciplineKey]
      : AutonomousCollegeComponents[disciplineKey];

    return (
      <Component
        disabled={globalStatus}
        data={heiData}
        SectinKey={section}
        FieldId={field}
      />
    );
  };

  // Final Render Logic With Redirect
  const renderComponent = () => {
    const type = instituteData?.institutionType?.toLowerCase();

    if (type === "university") return renderUniversityForm();
    if (type === "college") return renderCollegeForm();

    router.push(routes.UNAUTHORIZED);
    return null; // important to avoid rendering issues
  };

  return (
    <Grid container direction="column">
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

export default ClarificationIsarPage;
