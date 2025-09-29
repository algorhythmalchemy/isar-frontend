import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFLEU from "@/container/IsarPages/ISARLegalEducationUniversity/QualityAttributeFramework/QAFLEU";

export default function QAFLEUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Legal Education University"
        />
        <meta property="og:title" content="QAF | Legal Education University" />
        <meta
          property="og:description"
          content="NAAC QAF | Legal Education University"
        />
      </Head>
      <QAFLEU />
    </Box>
  );
}
