import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QTIATC from "@/container/IsarPages/NewColleges/ISARTeachingIntensiveAutonomousCollege/QualityAttributeFramework/QTIATC";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Teaching Intensive Autonomous College| NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Teaching Intensive Autonomous College"
        />
        <meta
          property="og:title"
          content="QAF | Teaching Intensive Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Teaching Intensive Autonomous College"
        />
      </Head>
      <QTIATC />
    </Box>
  );
}
