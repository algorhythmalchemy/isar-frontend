import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFLEU from "@/container/IsarPages/University/LegalEducation/QualityAttributeFramework/QAFLEU";

export default function QAFLegalEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="QAF | Legal Education University | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Legal Education University | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Legal Education University | NAAC"
        />
      </Head>
      <QAFLEU />
    </Box>
  );
}
