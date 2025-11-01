import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsTEIU from "@/container/IsarPages/University/TeachingIntensive/StudentDetails/StudentDetailsTEIU";

export default function StudentDetailsTeachingIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Teaching Intensive
          University | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Teaching Intensive University | NAAC"
        />
      </Head>
      <StudentDetailsTEIU />
    </Box>
  );
}
