import { useAuth } from "@/context/AuthContext";
import { getInstitutestatusByType } from "@/lib/axiosApiServices";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

function IsarPages() {
  const router = useRouter();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const getInstitutestatusType = async () => {
    try {
      const res = await getInstitutestatusByType(InstId);

      console.log(res);

      if (res?.institutionType?.toLowerCase() == "university") {
        router.push("/isar/university/executivesummary");
      } else if (res?.institutionType?.toLowerCase() == "college") {
        if (res?.subCategory?.toLowerCase() == "affiliated college") {
          router.push("/isar/affiliatecollege/executivesummary");
        } else if (
          res?.subCategory?.toLowerCase() == "autonomous college" ||
          res?.subCategory?.toLowerCase() === "stand-alone institution"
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
