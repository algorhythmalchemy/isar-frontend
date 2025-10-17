import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsLEU from "@/container/IsarPages/University/LegalEducation/StudentDetails/StudentDetailsLEU";

export default function StudentDetailsLegalEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Legal Education University |
          NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Legal Education University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Legal Education University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Legal Education University | NAAC"
        />
      </Head>
      <StudentDetailsLEU />
    </Box>
  );
}
