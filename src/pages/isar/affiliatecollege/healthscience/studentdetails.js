import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsHSAFC from "@/container/IsarPages/ISARAffiliateCollege/HealthScience/StudentDetails/StudentDetailsHSAFC";

export default function StudentDetailsHealthScienceAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Health Science Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Health Science Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsHSAFC />
    </Box>
  );
}
