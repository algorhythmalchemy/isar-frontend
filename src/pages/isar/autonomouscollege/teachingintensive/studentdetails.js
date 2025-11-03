import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsTEIATC from "@/container/IsarPages/AutonomousCollege/TeachingIntensive/StudentDetails/StudentDetailsTEIATC";

export default function StudentDetailsTeachingIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Teaching Intensive
          Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Teaching Intensive Autonomous College | NAAC"
        />
      </Head>
      <StudentDetailsTEIATC />
    </Box>
  );
}
