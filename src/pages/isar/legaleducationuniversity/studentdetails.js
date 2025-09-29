import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsLEU from "@/container/IsarPages/ISARLegalEducationUniversity/StudentDetails/StudentDetailsLEU";

export default function StudentDetailsLEUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Legal Education University |
          NAAC
        </title>
        <meta
          name="description"
          content="NAAC Student Details for Satisfaction Survey | Legal Education University"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Legal Education University"
        />
        <meta
          property="og:description"
          content="NAAC Student Details for Satisfaction Survey | Legal Education University"
        />
      </Head>
      <StudentDetailsLEU />
    </Box>
  );
}
