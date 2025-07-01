import AdminDashboard from "@/container/Admin/AdminDashboard/AdminDashboard";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function Admindashboard() {
  return (
    <Box>
      <Head>
        <title>Admin Dashboard | NAAC</title>
        <meta name="description" content="NAAC Admin Dashboard" />
        <meta property="og:title" content="Admin Dashboard" />
        <meta property="og:description" content="NAAC Admin Dashboard" />
      </Head>
      <AdminDashboard />
    </Box>
  );
}
