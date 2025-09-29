import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFHSU from "@/container/IsarPages/ISARHealthScienceUniversity/QualityAttributeFramework/QAFHSU";

export default function QAFHSUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Health Science University | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Health Science University"
        />
        <meta property="og:title" content="QAF | Health Science University" />
        <meta
          property="og:description"
          content="NAAC QAF | Health Science University"
        />
      </Head>
      <QAFHSU />
    </Box>
  );
}
