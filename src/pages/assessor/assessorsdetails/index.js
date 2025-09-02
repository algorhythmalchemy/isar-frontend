import AssessorsList from "@/container/Admin/Assessor/AssessorsList";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function CompletedAssessorsDetails() {
  return (
    <Box>
      <Head>
        <title>Completed Assessors</title>
      </Head>
      <AssessorsList />
    </Box>
  );
}
