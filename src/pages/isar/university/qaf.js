import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFU from "@/container/IsarPages/ISARUniversity/QualityAttributeFramework/QAFU";

export default function QAFUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | University | NAAC</title>
        <meta name="description" content="NAAC QAF | University" />
        <meta property="og:title" content="QAF | University" />
        <meta property="og:description" content="NAAC QAF | University" />
      </Head>
      <QAFU />
    </Box>
  );
}
