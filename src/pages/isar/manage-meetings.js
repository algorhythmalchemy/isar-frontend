import { Box } from "@mui/material";
import Head from "next/head";
import { useAuth } from "@/context/AuthContext";
import MeetingDates from "@/container/Meeting/MeetingDates";

export default function IsarPreview() {
  const { instituteData } = useAuth();

  return (
    <Box>
      <Head>
        <title>{instituteData?.instituteDiscipline || `NAAC`} | Meeting</title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <MeetingDates />
    </Box>
  );
}
