import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFCEU from "@/container/IsarPages/CommunityEngagementUniversity/QualityAttributeFramework";

export default function QAFCEUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Community Engagement University | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Community Engagement University"
        />
        <meta
          property="og:title"
          content="QAF | Community Engagement University"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Community Engagement University"
        />
      </Head>
      <QAFCEU />
    </Box>
  );
}
