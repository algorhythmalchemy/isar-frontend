import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFMLTU from "@/container/IsarPages/MultidisciplinaryUniversity/QualityAttributeFramework";

export default function QAFMLTUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Multidisciplinary University | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Multidisciplinary University"
        />
        <meta
          property="og:title"
          content="QAF | Multidisciplinary University"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Multidisciplinary University"
        />
      </Head>
      <QAFMLTU />
    </Box>
  );
}
