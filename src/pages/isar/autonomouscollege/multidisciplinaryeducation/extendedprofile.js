import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileMLTATC from "@/container/IsarPages/AutonomousCollege/MultidisciplinaryEducation/ExtendedProfile/ExtendedProfileMLTATC";

export default function ExtendedProfileMultidisciplinaryEducationAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Multi disciplinary Education and Research Intensive
          Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <ExtendedProfileMLTATC />
    </Box>
  );
}
