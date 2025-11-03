import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryMLTU from "@/container/IsarPages/University/Multidiscplinary/ExecutiveSummary/ExecutiveSummaryMLTU";

export default function ExecutiveSummaryMultidisciplinaryEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Multi disciplinary Education and Research
          Intensive University | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Multi disciplinary Education and Research Intensive University | NAAC"
        />
      </Head>
      <ExecutiveSummaryMLTU />
    </Box>
  );
}
