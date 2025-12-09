import { Box } from "@mui/material";
import Head from "next/head";
import { useAuth } from "@/context/AuthContext";
import ISARHEIReport from "@/container/Reports/ISARHEI";

export default function IsarPreview() {
  const { instituteData } = useAuth();

  return (
    <Box>
      <Head>
        <title>{instituteData?.instituteDiscipline || `NAAC`} | Reports</title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <ISARHEIReport />
    </Box>
  );
}
