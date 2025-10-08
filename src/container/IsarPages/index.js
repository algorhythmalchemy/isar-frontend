import { useAuth } from "@/context/AuthContext";
import { ATTRIBUTE_TYPE } from "@/utils/constant";
import routes from "@/utils/routes";
import { useRouter } from "next/router";
import { useEffect } from "react";

function IsarPages() {
  const router = useRouter();
  const { userInfo, instituteData } = useAuth();
  const InstId = userInfo?.instituteId;

  const getInstitutestatusType = async () => {
    try {
      if (
        instituteData?.institutionType?.toLowerCase() ===
        ATTRIBUTE_TYPE?.UNIVERSITY
      ) {
        router.push(`${routes?.ISAR_UNIVERSITY_EXECUTIVE_SUMMARY}`);
      } else if (
        instituteData?.institutionType?.toLowerCase() ===
        ATTRIBUTE_TYPE?.COLLEGE
      ) {
        if (
          instituteData?.subCategory?.toLowerCase() ===
          ATTRIBUTE_TYPE?.AFFILIATE
        ) {
          router.push(`${routes?.ISAR_COLLEGE_EXECUTIVE_SUMMARY}`);
        } else if (
          instituteData?.subCategory?.toLowerCase() ===
            ATTRIBUTE_TYPE?.AUTONOMOUS ||
          instituteData?.subCategory?.toLowerCase() ===
            ATTRIBUTE_TYPE?.STANDALONE
        ) {
          router.push(`${routes?.ISAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY}`);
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

  return <></>;
}

export default IsarPages;
