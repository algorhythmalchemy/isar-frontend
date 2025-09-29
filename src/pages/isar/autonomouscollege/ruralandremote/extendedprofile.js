import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileATCRAR from "@/container/IsarPages/NewColleges/ISARRuralRemoteLocationAutonomousCollege/ExtendedProfile/ExtendedProfileATCRAR";

export default function ExtendedProfileRARATC() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Rural & Remote Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Rural & Remote Autonomous College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Rural & Remote Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Rural & Remote Autonomous College"
        />
      </Head>
      <ExtendedProfileATCRAR />
    </Box>
  );
}
