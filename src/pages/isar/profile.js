import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import ProfileOfCommon from "@/container/IsarPages/ProfileOfUniversityCommon/ProfileOfCommon";

export default function IsarProfile() {
  return (
    <Box>
      <Head>
        <title>ISAR MODULE | NAAC</title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <ProfileOfCommon />
    </Box>
  );
}
