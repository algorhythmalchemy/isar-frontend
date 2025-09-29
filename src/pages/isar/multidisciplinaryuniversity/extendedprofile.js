import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileMLTU from "@/container/IsarPages/MultidisciplinaryUniversity/ExtendedProfile/ExtendedProfileMLTU";

export default function ExtendedProfileMLTUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Multidisciplinary University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile | Multidisciplinary University"
        />
        <meta
          property="og:title"
          content="Extended Profile | Multidisciplinary University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Multidisciplinary University"
        />
      </Head>
      <ExtendedProfileMLTU />
    </Box>
  );
}
