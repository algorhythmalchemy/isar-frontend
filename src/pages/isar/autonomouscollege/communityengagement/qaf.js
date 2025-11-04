import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFCEATC from "@/container/IsarPages/AutonomousCollege/CommunityEngagement/QualityAttributeFramework/QAFCEATC";

export default function QAFCommunityEngagementAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          QAF | Community Engagement and Service Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="QAF | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Community Engagement and Service Autonomous College | NAAC"
        />
      </Head>
      <QAFCEATC />
    </Box>
  );
}
