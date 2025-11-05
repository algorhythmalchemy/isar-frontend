import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryCEU from "@/container/IsarPages/University/CommunityEngagement/ExecutiveSummary/ExecutiveSummaryCEU";

export default function ExecutiveSummaryCommunityEngagementUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Community Engagement and Service University | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Community Engagement and Service University | NAAC"
        />
      </Head>
      <ExecutiveSummaryCEU />
    </Box>
  );
}
