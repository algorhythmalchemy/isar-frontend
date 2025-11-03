import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsMLTU from "@/container/IsarPages/University/Multidiscplinary/StudentDetails/StudentDetailsMLTU";

export default function StudentDetailsMultidisciplinaryEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Multi disciplinary Education
          and Research Intensive University | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive University | NAAC"
        />
      </Head>
      <StudentDetailsMLTU />
    </Box>
  );
}
