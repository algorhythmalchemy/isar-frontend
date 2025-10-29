import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsTEIAFC from "@/container/IsarPages/AffiliateCollege/TeachingIntensive/StudentDetails/StudentDetailsTEIAFC";

export default function StudentDetailsTeachingIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Teaching Intensive Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Teaching Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Teaching Intensive Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsTEIAFC />
    </Box>
  );
}
