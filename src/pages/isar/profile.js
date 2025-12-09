import { Box } from "@mui/material";
import Head from "next/head";
import { useAuth } from "@/context/AuthContext";

import ProfileOfInstitutionCommonPage from "../../container/IsarPages/ProfileOfInstitutionCommon";

export default function IsarProfile() {
  const { instituteData } = useAuth();

  return (
    <Box>
      <Head>
        <title>
          {instituteData?.instituteDiscipline || `NAAC`} | Profile of
          institution
        </title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <ProfileOfInstitutionCommonPage />
    </Box>
  );
}
