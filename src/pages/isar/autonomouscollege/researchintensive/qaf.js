import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFATCRI from "@/container/IsarPages/NewColleges/ISARResearchAutonomousCollege/QualityAttributeFramework/QAFATCRI";

export default function QAFRIATC() {
  return (
    <Box>
      <Head>
        <title>QAF | Research Intensive Autonomous College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Research Intensive Autonomous College"
        />
        <meta
          property="og:title"
          content="QAF | Research Intensive Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Research Intensive Autonomous College"
        />
      </Head>
      <QAFATCRI />
    </Box>
  );
}
