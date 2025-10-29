import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRARATC from "@/container/IsarPages/AutonomousCollege/RuralAndRemote/ExtendedProfile/ExtendedProfileRARATC";

export default function ExtendedProfileRuralAndRemoteAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Rural And Remote Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Rural And Remote Autonomous College | NAAC"
        />
      </Head>
      <ExtendedProfileRARATC />
    </Box>
  );
}
