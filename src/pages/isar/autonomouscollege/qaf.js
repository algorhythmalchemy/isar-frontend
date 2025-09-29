import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFATC from "@/container/IsarPages/ISARAutonomousCollege/QualityAttributeFramework/QAFATC";

export default function QAFAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Autonomous College | NAAC</title>
        <meta name="description" content="NAAC QAF | Autonomous College" />
        <meta property="og:title" content="QAF | Autonomous College" />
        <meta
          property="og:description"
          content="NAAC QAF | Autonomous College"
        />
      </Head>
      <QAFATC />
    </Box>
  );
}
