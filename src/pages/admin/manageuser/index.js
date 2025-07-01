import ManageUser from "@/container/Admin/ManageUser/ManageUser";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function Manageuser() {
  return (
    <Box>
      <Head>
        <title>Admin Manage User | NAAC</title>
        <meta name="description" content="NAAC Manage User" />
        <meta property="og:title" content="Manage User" />
        <meta property="og:description" content="NAAC Manage User" />
      </Head>
      <ManageUser />
    </Box>
  );
}
