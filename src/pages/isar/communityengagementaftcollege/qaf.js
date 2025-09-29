import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QCEA from "@/container/IsarPages/NewColleges/ISARCommunityEngagementServiceAffiliatedCollege/QualityAttributeFramework/QCEA";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Community Engagement Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Community Engagement Affiliate College"
        />
        <meta
          property="og:title"
          content="QAF | Community Engagement Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Community Engagement Affiliate College"
        />
      </Head>
      <QCEA />
    </Box>
  );
}
