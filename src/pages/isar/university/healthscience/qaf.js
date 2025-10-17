import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFHSU from "@/container/IsarPages/University/HealthScience/QualityAttributeFramework/QAFHSU";

export default function QAFHealthScienceUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Health Science University | NAAC</title>
        <meta
          name="description"
          content="QAF | Health Science University | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Health Science University | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Health Science University | NAAC"
        />
      </Head>
      <QAFHSU />
    </Box>
  );
}
