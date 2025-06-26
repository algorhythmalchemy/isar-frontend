import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import StudentDetailsPage from "@/container/IsarPages/StudentDetailsPage";

export default function StudentDetails() {
  return (
    <Box>
      <Head>
        <title>Student Details for Satisfaction Survey | NAAC</title>
        <meta
          name="description"
          content="NAAC Student Details for Satisfaction Survey"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey"
        />
        <meta
          property="og:description"
          content="NAAC Student Details for Satisfaction Survey"
        />
      </Head>
      <StudentDetailsPage />
    </Box>
  );
}
