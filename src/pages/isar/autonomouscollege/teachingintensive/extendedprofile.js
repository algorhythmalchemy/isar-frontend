import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileTEIATC from "@/container/IsarPages/AutonomousCollege/TeachingIntensive/ExtendedProfile/ExtendedProfileTEIATC";

export default function ExtendedProfileTeachingIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Teaching Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Teaching Intensive Autonomous College | NAAC"
        />
      </Head>
      <ExtendedProfileTEIATC />
    </Box>
  );
}
