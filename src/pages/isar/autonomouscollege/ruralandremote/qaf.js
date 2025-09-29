import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFATCRAR from "@/container/IsarPages/NewColleges/ISARRuralRemoteLocationAutonomousCollege/QualityAttributeFramework/QAFATCRAR";

export default function QAFRARATC() {
  return (
    <Box>
      <Head>
        <title>QAF | Rural & Remote Autonomous College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Rural & Remote Autonomous College"
        />
        <meta
          property="og:title"
          content="QAF | Rural & Remote Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Rural & Remote Autonomous College"
        />
      </Head>
      <QAFATCRAR />
    </Box>
  );
}
