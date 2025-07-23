import AdminSupport from "@/container/Admin/Chatbot/AdminSupport";

import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function adminsupport() {
  return (
    <Box>
      <Head>
        <title>Chatbot Admin Support | NAAC</title>
        <meta name="description" content="NAAC Chatbot Admin Support" />
        <meta property="og:title" content="Chatbot Admin Support" />
        <meta property="og:description" content="NAAC Chatbot Admin Support" />
      </Head>
      <AdminSupport />
    </Box>
  );
}
