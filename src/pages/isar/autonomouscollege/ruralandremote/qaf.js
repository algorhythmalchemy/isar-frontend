import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFRARATC from "@/container/IsarPages/AutonomousCollege/RuralAndRemote/QualityAttributeFramework/QAFRARATC";

export default function QAFRuralAndRemoteAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Rural And Remote Autonomous College | NAAC</title>
        <meta
          name="description"
          content="QAF | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Rural And Remote Autonomous College | NAAC"
        />
      </Head>
      <QAFRARATC />
    </Box>
  );
}
