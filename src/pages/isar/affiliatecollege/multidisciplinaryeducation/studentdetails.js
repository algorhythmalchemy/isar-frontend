import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsMLTAFC from "@/container/IsarPages/AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/StudentDetails/StudentDetailsMLTAFC";

export default function StudentDetailsMultidisciplinaryEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Multi disciplinary Education
          and Research Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsMLTAFC />
    </Box>
  );
}
