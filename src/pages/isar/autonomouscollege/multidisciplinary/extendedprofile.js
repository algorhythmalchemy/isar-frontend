import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileATCMLT from "@/container/IsarPages/NewColleges/ISARMultidisciplinaryAutonomousCollege/ExtendedProfile/ExtendedProfileATCMLT";

export default function ExtendedProfileMLTATC() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Multidisciplinary Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Extended Profile | Multidisciplinary Autonomous College"
        />
        <meta
          property="og:title"
          content="Extended Profile | Multidisciplinary Autonomous College"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Multidisciplinary Autonomous College"
        />
      </Head>
      <ExtendedProfileATCMLT />
    </Box>
  );
}
