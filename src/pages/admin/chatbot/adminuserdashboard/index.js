import AdminUserDashboard from "@/container/Admin/Chatbot/AdminUserDashboard";

import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function adminuserdashboard() {
  return (
    <Box>
      <Head>
        <title>Chatbot User Dashboard | NAAC</title>
        <meta name="description" content="NAAC Chatbot User Dashboard" />
        <meta property="og:title" content="Chatbot User Dashboard" />
        <meta property="og:description" content="NAAC Chatbot User Dashboard" />
      </Head>
      <AdminUserDashboard />
    </Box>
  );
}
