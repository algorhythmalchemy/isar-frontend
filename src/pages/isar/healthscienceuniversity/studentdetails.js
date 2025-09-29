import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsU from "@/container/IsarPages/ISARUniversity/StudentDetails/StudentDetailsU";

export default function StudentDetailsUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Health Science University |
          NAAC
        </title>
        <meta
          name="description"
          content="NAAC Student Details for Satisfaction Survey | Health Science University"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Health Science University"
        />
        <meta
          property="og:description"
          content="NAAC Student Details for Satisfaction Survey | Health Science University"
        />
      </Head>
      <StudentDetailsU />
    </Box>
  );
}
