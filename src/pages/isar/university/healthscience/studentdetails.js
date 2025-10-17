import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsHSU from "@/container/IsarPages/University/HealthScience/StudentDetails/StudentDetailsHSU";

export default function StudentDetailsHealthScienceUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Health Science University |
          NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Health Science University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Health Science University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Health Science University | NAAC"
        />
      </Head>
      <StudentDetailsHSU />
    </Box>
  );
}
