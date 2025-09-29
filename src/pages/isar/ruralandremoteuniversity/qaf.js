import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFRARU from "@/container/IsarPages/ISARRuralAndRemoteUniversity/QualityAttributeFramework/QAFRAR";

export default function QAFRARUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Rural & Remote University | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Rural & Remote University"
        />
        <meta property="og:title" content="QAF | Rural & Remote University" />
        <meta
          property="og:description"
          content="NAAC QAF | Rural & Remote University"
        />
      </Head>
      <QAFRARU />
    </Box>
  );
}
