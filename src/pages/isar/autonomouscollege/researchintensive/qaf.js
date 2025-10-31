import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFRSATC from "@/container/IsarPages/AutonomousCollege/ResearchIntensive/QualityAttributeFramework/QAFRSATC";

export default function QAFResearchIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Research Intensive Autonomous College | NAAC</title>
        <meta
          name="description"
          content="QAF | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <QAFRSATC />
    </Box>
  );
}
