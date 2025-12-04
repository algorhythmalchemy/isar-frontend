import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFCEAFC from "@/container/IsarPages/AffiliateCollege/CommunityEngagement/QualityAttributeFramework/QAFCEAFC";

export default function QAFCommunityEngagementAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          QAF | Community Engagement and Service Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="QAF | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Community Engagement and Service Affiliate College | NAAC"
        />
      </Head>
      <QAFCEAFC />
    </Box>
  );
}
