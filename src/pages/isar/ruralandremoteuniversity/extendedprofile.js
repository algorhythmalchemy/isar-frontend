import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRARU from "@/container/IsarPages/ISARRuralAndRemoteUniversity/ExtendedProfile/ExtendedProfileRARU";

export default function ExtendedProfileRARUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Rural & Remote University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile | Rural & Remote University"
        />
        <meta
          property="og:title"
          content="Extended Profile | Rural & Remote University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Rural & Remote University"
        />
      </Head>
      <ExtendedProfileRARU />
    </Box>
  );
}
