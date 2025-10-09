import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFU from "@/container/IsarPages/ISARUniversity/General/QualityAttributeFramework/QAFU";

export default function QAFUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | University | NAAC</title>
        <meta name="description" content="QAF | University | NAAC" />
        <meta property="og:title" content="QAF | University | NAAC" />
        <meta property="og:description" content="QAF | University | NAAC" />
      </Head>
      <QAFU />
    </Box>
  );
}
