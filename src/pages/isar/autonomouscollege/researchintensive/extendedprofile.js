import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileATCRI from "@/container/IsarPages/NewColleges/ISARResearchAutonomousCollege/ExtendedProfile/ExtendedProfileATCRI";

export default function ExtendedProfileRIATC() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile Research intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile Research intensive Autonomous College"
        />
        <meta
          property="og:title"
          content="Extended Profile Research intensive Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile Research intensive Autonomous College"
        />
      </Head>
      <ExtendedProfileATCRI />
    </Box>
  );
}
