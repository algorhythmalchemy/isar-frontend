import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsAFC from "@/container/IsarPages/ISARAffiliateCollege/General/StudentDetails/StudentDetailsAFC";

export default function StudentDetailsAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsAFC />
    </Box>
  );
}
