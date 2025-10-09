import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsU from "@/container/IsarPages/ISARUniversity/General/StudentDetails/StudentDetailsU";

export default function StudentDetailsUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | University | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | University | NAAC"
        />
      </Head>
      <StudentDetailsU />
    </Box>
  );
}
