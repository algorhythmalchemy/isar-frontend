import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfMLTATC from "@/container/IsarPages/AutonomousCollege/MultidisciplinaryEducation/ProfileOfAutonomousCollege/ProfileOfMLTATC";

export default function ProfileOfMultidisciplinaryEducationAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Multi disciplinary Education and Research
          Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <ProfileOfMLTATC />
    </Box>
  );
}
