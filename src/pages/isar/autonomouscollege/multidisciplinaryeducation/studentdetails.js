import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsMLTATC from "@/container/IsarPages/AutonomousCollege/MultidisciplinaryEducation/StudentDetails/StudentDetailsMLTATC";

export default function StudentDetailsMultidisciplinaryEducationAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Multi disciplinary Education
          and Research Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <StudentDetailsMLTATC />
    </Box>
  );
}
