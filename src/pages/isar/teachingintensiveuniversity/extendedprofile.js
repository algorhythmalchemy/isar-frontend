import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileTEIU from "@/container/IsarPages/TeachingIntensiveUniversity/ExtendedProfile/ExtendedProfileTEIU";

export default function ExtendedProfileTEIUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Teaching Intensive University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile | Teaching Intensive University"
        />
        <meta
          property="og:title"
          content="Extended Profile | Teaching Intensive University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Teaching Intensive University"
        />
      </Head>
      <ExtendedProfileTEIU />
    </Box>
  );
}
