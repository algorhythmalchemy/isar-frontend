import { useAuth } from "@/context/AuthContext";
import { ATTRIBUTE_TYPE, UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect } from "react";

function IsarPages() {
  const router = useRouter();
  const { userInfo, instituteData } = useAuth();
  const InstId = userInfo?.instituteId;

  // Normalize values once
  const instType = instituteData?.institutionType?.toLowerCase();
  const discipline = instituteData?.instituteDiscipline?.toLowerCase();
  const subCat = instituteData?.subCategory?.toLowerCase();

  // UNIVERSITY ROUTE MAP
  const UNIVERSITY_ROUTES = {
    [UNIVERSITY_SOB.HEALTH_SCIENCE]:
      routes.ISAR_HS_UNIVERSITY_EXECUTIVE_SUMMARY,
    [UNIVERSITY_SOB.SKILL_INTENSIVE]:
      routes.ISAR_SK_UNIVERSITY_EXECUTIVE_SUMMARY,
    [UNIVERSITY_SOB.RESEARCH_INTENSIVE]:
      routes.ISAR_RS_UNIVERSITY_EXECUTIVE_SUMMARY,
    [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]:
      routes.ISAR_CE_UNIVERSITY_EXECUTIVE_SUMMARY,
    [UNIVERSITY_SOB.TEACHING_INTENSIVE]:
      routes.ISAR_TEI_UNIVERSITY_EXECUTIVE_SUMMARY,
    [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
      routes.ISAR_MLT_UNIVERSITY_EXECUTIVE_SUMMARY,
    [UNIVERSITY_SOB.LEGAL_EDUCATION]:
      routes.ISAR_LE_UNIVERSITY_EXECUTIVE_SUMMARY,
    [UNIVERSITY_SOB.RURAL_AND_REMOTE_LOCATION]:
      routes.ISAR_RAR_UNIVERSITY_EXECUTIVE_SUMMARY,
  };

  // COLLEGE (AFFILIATE) ROUTE MAP
  const AFFILIATE_ROUTES = {
    "legal education": routes.ISAR_LE_COLLEGE_EXECUTIVE_SUMMARY,
    general: routes.ISAR_COLLEGE_EXECUTIVE_SUMMARY,
    "teacher education": routes.ISAR_TE_COLLEGE_EXECUTIVE_SUMMARY,
    "health science": routes.ISAR_HS_COLLEGE_EXECUTIVE_SUMMARY,
    "community engagement and service":
      routes.ISAR_CE_COLLEGE_EXECUTIVE_SUMMARY,
    "teaching intensive": routes.ISAR_TEI_COLLEGE_EXECUTIVE_SUMMARY,
    "rural and remote location": routes.ISAR_RAR_COLLEGE_EXECUTIVE_SUMMARY,
    "research intensive": routes.ISAR_RS_COLLEGE_EXECUTIVE_SUMMARY,
    "multi disciplinary education and research intensive":
      routes.ISAR_MLT_COLLEGE_EXECUTIVE_SUMMARY,
  };

  // COLLEGE (AUTONOMOUS / STANDALONE) ROUTE MAP
  const AUTO_ROUTES = {
    general: routes.ISAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY,
    "community engagement and service":
      routes.ISAR_CE_AUTO_COLLEGE_EXECUTIVE_SUMMARY,
    "teaching intensive": routes.ISAR_TEI_AUTO_COLLEGE_EXECUTIVE_SUMMARY,
    "multi disciplinary education and research intensive":
      routes.ISAR_MLT_AUTO_COLLEGE_EXECUTIVE_SUMMARY,
    "research intensive": routes.ISAR_RS_AUTO_COLLEGE_EXECUTIVE_SUMMARY,
    "rural and remote location": routes.ISAR_RAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY,
  };

  const getInstitutestatusType = () => {
    if (!instType) return;
    // UNIVERSITY
    if (instType === ATTRIBUTE_TYPE.UNIVERSITY) {
      const route =
        UNIVERSITY_ROUTES[discipline] ||
        routes.ISAR_UNIVERSITY_EXECUTIVE_SUMMARY;
      router.push(route);
      return;
    }
    // COLLEGE
    if (instType === ATTRIBUTE_TYPE.COLLEGE) {
      // AFFILIATE
      if (subCat === ATTRIBUTE_TYPE.AFFILIATE) {
        const route = AFFILIATE_ROUTES[discipline];
        if (route) router.push(route);
        return;
      }

      if (
        subCat === ATTRIBUTE_TYPE.AUTONOMOUS ||
        subCat === ATTRIBUTE_TYPE.STANDALONE
      ) {
        const route = AUTO_ROUTES[discipline];
        if (route) router.push(route);
        return;
      }
    }
  };

  useEffect(() => {
    if (userInfo?.instRole === "hei" && InstId !== undefined) {
      getInstitutestatusType();
    }
  }, [InstId, userInfo?.instRole]);

  return <></>;
}

export default IsarPages;
