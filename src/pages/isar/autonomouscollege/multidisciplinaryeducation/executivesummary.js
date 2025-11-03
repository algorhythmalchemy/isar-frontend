import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryMLTATC from "@/container/IsarPages/AutonomousCollege/MultidisciplinaryEducation/ExecutiveSummary/ExecutiveSummaryMLTATC";

export default function ExecutiveSummaryMultidisciplinaryEducationAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Multi disciplinary Education and Research
          Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <ExecutiveSummaryMLTATC />
    </Box>
  );
}
