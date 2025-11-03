import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFMLTU from "@/container/IsarPages/University/Multidiscplinary/QualityAttributeFramework/QAFMLTU";

export default function QAFMultidisciplinaryEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>
          QAF | Multi disciplinary Education and Research Intensive University |
          NAAC
        </title>
        <meta
          name="description"
          content="QAF | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Multi disciplinary Education and Research Intensive University | NAAC"
        />
      </Head>
      <QAFMLTU />
    </Box>
  );
}
