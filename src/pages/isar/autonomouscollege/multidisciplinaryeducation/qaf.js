import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFMLTATC from "@/container/IsarPages/AutonomousCollege/MultidisciplinaryEducation/QualityAttributeFramework/QAFMLTATC";

export default function QAFMultidisciplinaryEducationAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          QAF | Multi disciplinary Education and Research Intensive Autonomous
          College | NAAC
        </title>
        <meta
          name="description"
          content="QAF | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <QAFMLTATC />
    </Box>
  );
}
