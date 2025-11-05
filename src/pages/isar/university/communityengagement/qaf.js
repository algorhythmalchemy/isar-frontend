import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import QAFCEU from "@/container/IsarPages/University/CommunityEngagement/QualityAttributeFramework/QAFCEU";

export default function QAFCommunityEngagementUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Community Engagement and Service University | NAAC</title>
        <meta
          name="description"
          content="QAF | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Community Engagement and Service University | NAAC"
        />
      </Head>
      <QAFCEU />
    </Box>
  );
}
