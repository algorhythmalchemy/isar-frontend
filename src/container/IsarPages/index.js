import { useAuth } from "@/context/AuthContext";
import { getInstitutestatusByType } from "@/lib/axiosApiServices";
import { ATTRIBUTE_TYPE } from "@/utils/constant";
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
        router.push("/isar/university/executivesummary");
      } else if (
        res?.institutionType?.toLowerCase() === ATTRIBUTE_TYPE?.COLLEGE
      ) {
        if (res?.subCategory?.toLowerCase() === ATTRIBUTE_TYPE?.AFFILIATE) {
          router.push("/isar/affiliatecollege/executivesummary");
        } else if (
          res?.subCategory?.toLowerCase() === ATTRIBUTE_TYPE?.AUTONOMOUS ||
          res?.subCategory?.toLowerCase() === ATTRIBUTE_TYPE?.STANDALONE
        ) {
          router.push("/isar/autonomouscollege/executivesummary");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (InstId !== undefined) {
      getInstitutestatusType();
    }
  }, [InstId]);
  return <></>;
}

export default IsarPages;
