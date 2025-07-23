import Overview from "@/container/Admin/Chatbot/Overview";

import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function overview() {
  return (
    <Box>
      <Head>
        <title>Chatbot Overview | NAAC</title>
        <meta name="description" content="NAAC Chatbot Overview" />
        <meta property="og:title" content="Chatbot Overview" />
        <meta property="og:description" content="NAAC Chatbot Overview" />
      </Head>
      <Overview />
    </Box>
  );
}
