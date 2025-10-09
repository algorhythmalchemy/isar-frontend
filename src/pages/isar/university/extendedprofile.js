import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileU from "@/container/IsarPages/ISARUniversity/General/ExtendedProfile/ExtendedProfileU";

export default function ExtendedProfileUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | University | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | University | NAAC"
        />
      </Head>
      <ExtendedProfileU />
    </Box>
  );
}
