import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsRARATC from "@/container/IsarPages/AutonomousCollege/RuralAndRemote/StudentDetails/StudentDetailsRARATC";

export default function StudentDetailsRuralAndRemoteAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Rural And Remote Autonomous
          College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Rural And Remote Autonomous College | NAAC"
        />
      </Head>
      <StudentDetailsRARATC />
    </Box>
  );
}
