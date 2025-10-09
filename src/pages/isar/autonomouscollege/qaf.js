import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFATC from "@/container/IsarPages/ISARAutonomousCollege/General/QualityAttributeFramework/QAFATC";

export default function QAFAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Autonomous College | NAAC</title>
        <meta name="description" content="QAF | Autonomous College | NAAC" />
        <meta property="og:title" content="QAF | Autonomous College | NAAC" />
        <meta
          property="og:description"
          content="QAF | Autonomous College | NAAC"
        />
      </Head>
      <QAFATC />
    </Box>
  );
}
