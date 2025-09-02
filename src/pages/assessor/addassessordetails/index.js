import AddNewAssessors from "@/container/Admin/Assessor/AddNewAssessors";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function AddAssessorDetails() {
  return (
    <Box>
      <Head>
        <title>Add Assessors</title>
      </Head>
      <AddNewAssessors />
    </Box>
  );
}
