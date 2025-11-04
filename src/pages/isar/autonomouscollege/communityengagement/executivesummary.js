import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryCEATC from "@/container/IsarPages/AutonomousCollege/CommunityEngagement/ExecutiveSummary/ExecutiveSummaryCEATC";

export default function ExecutiveSummaryCommunityEngagementAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Community Engagement and Service Autonomous
          College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Community Engagement and Service Autonomous College | NAAC"
        />
      </Head>
      <ExecutiveSummaryCEATC />
    </Box>
  );
}
