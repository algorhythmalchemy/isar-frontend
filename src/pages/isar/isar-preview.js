import { Box } from "@mui/material";
import Head from "next/head";
import { useAuth } from "@/context/AuthContext";
import IsarPreviewPage from "../../container/IsarPages/IsarPreviewPage";

export default function IsarPreview() {
  const { instituteData } = useAuth();

  return (
    <Box>
      <Head>
        <title>
          {instituteData?.subCategory || `ISAR MODULE`} |{" "}
          {instituteData?.instituteDiscipline || `NAAC`}
        </title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <IsarPreviewPage />
    </Box>
  );
}
