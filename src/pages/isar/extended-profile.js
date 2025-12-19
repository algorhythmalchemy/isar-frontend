import { Box } from "@mui/material";
import Head from "next/head";
import IsarExtendedProfile from "@/container/IsarPages/IsarExtendedProfile";
import { useAuth } from "@/context/AuthContext";

export default function ExtendedProfile() {
  const { instituteData } = useAuth();

  return (
    <Box>
      <Head>
        <title>
          {instituteData?.subCategory !== "-"
            ? instituteData?.subCategory
            : instituteData?.institutionType || `ISAR MODULE`}{" "}
          | {instituteData?.instituteDiscipline || `NAAC`}
        </title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <IsarExtendedProfile />
    </Box>
  );
}
