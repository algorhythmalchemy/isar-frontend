import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileU from "@/container/IsarPages/ISARUniversity/ExtendedProfile/ExtendedProfileU";

export default function ExtendedProfileUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | University | NAAC</title>
        <meta name="description" content="NAAC Extended Profile | University" />
        <meta property="og:title" content="Extended Profile | University" />
        <meta
          property="og:description"
          content="NAAC Extended Profile | University"
        />
      </Head>
      <ExtendedProfileU />
    </Box>
  );
}
