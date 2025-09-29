import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileHSU from "@/container/IsarPages/ISARHealthScienceUniversity/ExtendedProfile/ExtendedProfileHSU";

export default function ExtendedProfileHSUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Health Science University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile | Health Science University"
        />
        <meta
          property="og:title"
          content="Extended Profile | Health Science University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Health Science University"
        />
      </Head>
      <ExtendedProfileHSU />
    </Box>
  );
}
