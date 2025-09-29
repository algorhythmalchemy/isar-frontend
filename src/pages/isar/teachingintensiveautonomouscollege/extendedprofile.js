import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileATC from "@/container/IsarPages/NewColleges/ISARTeachingIntensiveAutonomousCollege/ExtendedProfile/ExtendedProfileATC";

export default function ExtendedProfileAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Teaching Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Teaching Intensive Autonomous College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Teaching Intensive Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Teaching Intensive Autonomous College"
        />
      </Head>
      <ExtendedProfileATC />
    </Box>
  );
}
