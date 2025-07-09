import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import StudentDetailsAC from "@/container/IsarPages/ISARAffiliateCollege/StudentDetails/StudentDetailsAC";

export default function StudentDetailsAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey Affiliate College| NAAC
        </title>
        <meta
          name="description"
          content="NAAC Student Details for Satisfaction Survey Affiliate College"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Student Details for Satisfaction Survey Affiliate College"
        />
      </Head>
      <StudentDetailsAC />
    </Box>
  );
}
