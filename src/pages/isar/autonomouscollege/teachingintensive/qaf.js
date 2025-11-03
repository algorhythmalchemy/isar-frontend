import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFTEIATC from "@/container/IsarPages/AutonomousCollege/TeachingIntensive/QualityAttributeFramework/QAFTEIATC";

export default function QAFTeachingIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Teaching Intensive Autonomous College | NAAC</title>
        <meta
          name="description"
          content="QAF | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Teaching Intensive Autonomous College | NAAC"
        />
      </Head>
      <QAFTEIATC />
    </Box>
  );
}
