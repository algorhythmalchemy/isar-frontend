import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsTEAFC from "@/container/IsarPages/AffiliateCollege/TeacherEducation/StudentDetails/StudentDetailsTEAFC";

export default function StudentDetailsTeacherEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Teacher Education Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Teacher Education Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsTEAFC />
    </Box>
  );
}
