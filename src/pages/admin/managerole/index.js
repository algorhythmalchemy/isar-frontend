import ManageRole from "@/container/Admin/ManageRole/ManageRole";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function Managerole() {
  return (
    <Box>
      <Head>
        <title>Admin Manage Role | NAAC</title>
        <meta name="description" content="NAAC Manage Role" />
        <meta property="og:title" content="Manage Role" />
        <meta property="og:description" content="NAAC Manage Role" />
      </Head>
      <ManageRole />
    </Box>
  );
}
