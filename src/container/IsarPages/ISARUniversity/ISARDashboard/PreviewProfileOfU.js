import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { useTranslation } from "react-i18next";

import NaaCLoader from "@/components/NaaCLoader";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import DynamicStepsUI from "@/container/ClarificationIRBA/DynamicStepsUI";

import { useAuth } from "@/context/AuthContext";

import { getInstituteDetails } from "@/lib/axiosApiServices";

const PreviewProfileOfU = () => {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchProfileForATC();
    }
  }, [InstId]);

  const fetchProfileForATC = () => {
    setLoading(true);
    getInstituteDetails(InstId)
      .then((res) => {
        if (res) {
          setPreviewData(res);
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Box>
      {loading && <NaaCLoader />}
      {previewData ? (
        <DynamicStepsUI
          // previewData={{
          //   ...previewData,
          //   generalInformation: previewData?.generalInformationForClg,
          //   academicInformation: previewData?.academicInformationForClg,
          // }}
          previewData={previewData}
          type={previewData?.basicDetails?.institutionType}
        />
      ) : (
        <Typography variant="body1">{t("No data available")}</Typography>
      )}
    </Box>
  );
};

export default PreviewProfileOfU;
