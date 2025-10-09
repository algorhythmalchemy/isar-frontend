import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileATC from "@/container/IsarPages/ISARAutonomousCollege/General/ExtendedProfile/ExtendedProfileATC";

export default function ExtendedProfileAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Autonomous College | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Autonomous College | NAAC"
        />
      </Head>
      <ExtendedProfileATC />
    </Box>
  );
}
