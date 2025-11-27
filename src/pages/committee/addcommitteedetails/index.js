import AddNewCommittee from "@/container/Admin/Committee/AddNewCommittee";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function AddCommitteeDetails() {
  return (
    <Box>
      <Head>
        <title>Add Committee</title>
      </Head>
      <AddNewCommittee />
    </Box>
  );
}
