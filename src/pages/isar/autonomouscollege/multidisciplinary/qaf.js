import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFATCMLT from "@/container/IsarPages/NewColleges/ISARMultidisciplinaryAutonomousCollege/QualityAttributeFramework/QAFMLTATC";

export default function QAFMLTATC() {
  return (
    <Box>
      <Head>
        <title>QAF | Multidisciplinary Autonomous College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Multidisciplinary Autonomous College"
        />
        <meta
          property="og:title"
          content="QAF | Multidisciplinary Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Multidisciplinary Autonomous College"
        />
      </Head>
      <QAFATCMLT />
    </Box>
  );
}
