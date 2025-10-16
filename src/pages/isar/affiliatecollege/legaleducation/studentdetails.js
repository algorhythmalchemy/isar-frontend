import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsLEAFC from "@/container/IsarPages/AffiliateCollege/LegalEducation/StudentDetails/StudentDetailsLEAFC";

export default function StudentDetailsLegalEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Legal Education Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Legal Education Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsLEAFC />
    </Box>
  );
}
