import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileLEU from "@/container/IsarPages/ISARLegalEducationUniversity/ExtendedProfile/ExtendedProfileLEU";

export default function ExtendedProfileLEUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile | Legal Education University"
        />
        <meta
          property="og:title"
          content="Extended Profile | Legal Education University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Legal Education University"
        />
      </Head>
      <ExtendedProfileLEU />
    </Box>
  );
}
