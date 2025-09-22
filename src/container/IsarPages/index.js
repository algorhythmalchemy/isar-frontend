import { useAuth } from "@/context/AuthContext";
import { getInstitutestatusByType } from "@/lib/axiosApiServices";
import { ATTRIBUTE_TYPE, UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

function IsarPages() {
  const router = useRouter();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const getInstitutestatusType = async () => {
    try {
      const res = await getInstitutestatusByType(InstId);
      if (res?.institutionType?.toLowerCase() === ATTRIBUTE_TYPE?.UNIVERSITY) {
        if (
          res?.instituteDiscipline?.toLowerCase() ===
          UNIVERSITY_SOB.HEALTH_SCIENCE
        ) {
          router.push(`${routes?.ISAR_HS_UNIVERSITY_EXTENDED_PROFILE}`);
        } else if (
          res?.instituteDiscipline?.toLowerCase() ===
          UNIVERSITY_SOB.SKILL_INTENSIVE
        ) {
          router.push(`${routes?.ISAR_SK_UNIVERSITY_EXTENDED_PROFILE}`);
        } else if (
          res?.instituteDiscipline?.toLowerCase() ===
          UNIVERSITY_SOB.RESEARCH_INTENSIVE
        ) {
          router.push(`${routes?.ISAR_RS_UNIVERSITY_EXTENDED_PROFILE}`);
        } else if (
          res?.instituteDiscipline?.toLowerCase() ===
          UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE
        ) {
          router.push(`${routes?.ISAR_CE_UNIVERSITY_EXTENDED_PROFILE}`);
        } else if (
          res?.instituteDiscipline?.toLowerCase() ===
          UNIVERSITY_SOB.TEACHING_INTENSIVE
        ) {
          router.push(`${routes?.ISAR_TEI_UNIVERSITY_EXTENDED_PROFILE}`);
        } else if (
          res?.instituteDiscipline?.toLowerCase() ===
          UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE
        ) {
          router.push(`${routes?.ISAR_MLT_UNIVERSITY_EXTENDED_PROFILE}`);
        } else if (
          res?.instituteDiscipline?.toLowerCase() ===
          UNIVERSITY_SOB.LEGAL_EDUCATION
        ) {
          router.push(`${routes?.ISAR_LE_UNIVERSITY_EXTENDED_PROFILE}`);
        } else if (
          res?.instituteDiscipline?.toLowerCase() ===
          UNIVERSITY_SOB.RURAL_AND_REMOTE_LOCATION
        ) {
          router.push(`${routes?.ISAR_RAR_UNIVERSITY_EXTENDED_PROFILE}`);
        } else {
          router.push(`${routes?.ISAR_UNIVERSITY_EXTENDED_PROFILE}`);
        }
      } else if (
        res?.institutionType?.toLowerCase() === ATTRIBUTE_TYPE?.COLLEGE
      ) {
        if (res?.subCategory?.toLowerCase() === ATTRIBUTE_TYPE?.AFFILIATE) {
          if (res?.instituteDiscipline?.toLowerCase() === "legal education") {
            router.push(`${routes?.ISAR_LEAGAL_COLLEGE_EXTENDED_PROFILE}`);
          } else if (res?.instituteDiscipline?.toLowerCase() === "general") {
            router.push(`${routes?.ISAR_COLLEGE_EXTENDED_PROFILE}`);
          } else if (
            res?.instituteDiscipline?.toLowerCase() === "teacher education"
          ) {
            router.push(`${routes?.ISAR_TEACHER_COLLEGE_EXTENDED_PROFILE}`);
          } else if (
            res?.instituteDiscipline?.toLowerCase() === "health science"
          ) {
            router.push(`${routes?.ISAR_HSC_COLLEGE_EXTENDED_PROFILE}`);
          } else if (
            res?.instituteDiscipline?.toLowerCase() ===
            "community engagement and service"
          ) {
            router.push(`${routes?.ISAR_CESAF_COLLEGE_EXTENDED_PROFILE}`);
          } else if (
            res?.instituteDiscipline?.toLowerCase() === "teaching intensive"
          ) {
            router.push(`${routes?.ISAR_TIAF_COLLEGE_EXTENDED_PROFILE}`);
          }
        } else if (
          res?.subCategory?.toLowerCase() === ATTRIBUTE_TYPE?.AUTONOMOUS ||
          res?.subCategory?.toLowerCase() === ATTRIBUTE_TYPE?.STANDALONE
        ) {
          if (res?.instituteDiscipline?.toLowerCase() === "legal education") {
            router.push(`${routes?.ISAR_LEAGAL_COLLEGE_EXTENDED_PROFILE}`);
          } else if (res?.instituteDiscipline?.toLowerCase() === "general") {
            router.push(`${routes?.ISAR_AUTO_COLLEGE_EXTENDED_PROFILE}`);
          } else if (
            res?.instituteDiscipline?.toLowerCase() ===
            "community engagement and service"
          ) {
            router.push(`${routes?.ISAR_CESAU_COLLEGE_EXTENDED_PROFILE}`);
          } else if (
            res?.instituteDiscipline?.toLowerCase() === "teaching intensive"
          ) {
            router.push(`${routes?.ISAR_TIAU_COLLEGE_EXTENDED_PROFILE}`);
          }
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (userInfo?.instRole === "hei" && InstId !== undefined) {
      getInstitutestatusType();
    }
  }, [InstId, userInfo?.instRole]);

  // useEffect(() => {
  //   if (InstId !== undefined) {
  //     getInstitutestatusType();
  //   }
  // }, [InstId]);
  return <></>;
}

export default IsarPages;
