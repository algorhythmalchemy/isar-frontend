import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

// import QCEAU from "@/container/IsarPages/NewColleges/ISARCommunityEngagementServiceAutonomousCollege/QualityAttributeFramework/QCEAU";
import QCEAU from "@/container/IsarPages/communityAutonomousWithSupportingDocs/QualityAttributeFramework/QCEAU";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Community Engagement Autonomous College| NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Community Engagement Autonomous College"
        />
        <meta
          property="og:title"
          content="QAF | Community Engagement Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Community Engagement Autonomous College"
        />
      </Head>
      <QCEAU />
    </Box>
  );
}
